'use strict';

(() => {
    /* ==========================================================
       PERSONAL PERFORMANCE
       Arquivo: src/js/ferramentas.js

       Responsável por:
       - Calculadora de IMC
       - Metabolismo basal
       - Calorias de manutenção
       - Meta calórica diária
       - Registro de medidas
       - Histórico salvo no navegador
       - Filtros por período
       - Resumo de evolução
       - Gráfico com Chart.js
       ========================================================== */

    const CONFIG = Object.freeze({
        storageKey: 'personalPerformanceProgressRecords',
        storageVersion: 1,
        locale: 'pt-BR',
        minimumChartRecords: 2,

        goalAdjustments: Object.freeze({
            lose: 0.85,
            maintain: 1,
            gain: 1.1
        })
    });

    const METRICS = Object.freeze({
        weight: {
            label: 'Peso',
            unit: 'kg'
        },

        waist: {
            label: 'Cintura',
            unit: 'cm'
        },

        chest: {
            label: 'Peito',
            unit: 'cm'
        },

        arm: {
            label: 'Braço',
            unit: 'cm'
        },

        thigh: {
            label: 'Coxa',
            unit: 'cm'
        }
    });

    const state = {
        records: [],
        activePeriod: 'all',
        chart: null
    };

    const $ = (
        selector,
        context = document
    ) => context.querySelector(selector);

    const $$ = (
        selector,
        context = document
    ) => [...context.querySelectorAll(selector)];

    /* ==========================================================
       FUNÇÕES AUXILIARES
       ========================================================== */

    function clamp(
        value,
        minimum,
        maximum
    ) {
        return Math.min(
            Math.max(value, minimum),
            maximum
        );
    }

    function parseNumber(value) {
        if (typeof value === 'number') {
            return Number.isFinite(value)
                ? value
                : NaN;
        }

        const normalized = String(
            value ?? ''
        )
            .trim()
            .replace(',', '.');

        const number = Number(normalized);

        return Number.isFinite(number)
            ? number
            : NaN;
    }

    function formatDecimal(
        value,
        maximumFractionDigits = 1
    ) {
        if (!Number.isFinite(value)) {
            return '—';
        }

        return new Intl.NumberFormat(
            CONFIG.locale,
            {
                minimumFractionDigits: 0,
                maximumFractionDigits
            }
        ).format(value);
    }

    function formatInteger(value) {
        if (!Number.isFinite(value)) {
            return '0';
        }

        return new Intl.NumberFormat(
            CONFIG.locale,
            {
                maximumFractionDigits: 0
            }
        ).format(
            Math.round(value)
        );
    }

    function getTodayISO() {
        const now = new Date();

        const year =
            now.getFullYear();

        const month = String(
            now.getMonth() + 1
        ).padStart(2, '0');

        const day = String(
            now.getDate()
        ).padStart(2, '0');

        return `${year}-${month}-${day}`;
    }

    function parseLocalDate(isoDate) {
        if (
            !/^\d{4}-\d{2}-\d{2}$/.test(
                String(isoDate)
            )
        ) {
            return null;
        }

        const [
            year,
            month,
            day
        ] = isoDate
            .split('-')
            .map(Number);

        const date = new Date(
            year,
            month - 1,
            day
        );

        if (
            date.getFullYear() !== year ||
            date.getMonth() !== month - 1 ||
            date.getDate() !== day
        ) {
            return null;
        }

        date.setHours(
            12,
            0,
            0,
            0
        );

        return date;
    }

    function formatDate(isoDate) {
        const date =
            parseLocalDate(isoDate);

        if (!date) {
            return 'Data inválida';
        }

        return new Intl.DateTimeFormat(
            CONFIG.locale,
            {
                day: '2-digit',
                month: '2-digit',
                year: 'numeric'
            }
        ).format(date);
    }

    function createRecordId() {
        if (
            window.crypto?.randomUUID
        ) {
            return window.crypto.randomUUID();
        }

        return (
            `record-${Date.now()}-` +
            Math.random()
                .toString(16)
                .slice(2)
        );
    }

    function getCssVariable(
        name,
        fallback
    ) {
        const value =
            getComputedStyle(
                document.documentElement
            )
                .getPropertyValue(name)
                .trim();

        return value || fallback;
    }

    function notify({
        title,
        message,
        type = 'success',
        duration = 4200
    }) {
        const container =
            $('#toastContainer');

        if (!container) {
            return;
        }

        const toast =
            document.createElement(
                'article'
            );

        toast.className =
            `toast toast--${type}`;

        toast.setAttribute(
            'role',
            type === 'error'
                ? 'alert'
                : 'status'
        );

        const icon =
            type === 'error'
                ? `
                    <path
                        d="M12 8v5m0 3h.01"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                    />

                    <circle
                        cx="12"
                        cy="12"
                        r="9"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.8"
                    />
                `
                : `
                    <path
                        d="m7 12 3 3 7-7"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                    />

                    <circle
                        cx="12"
                        cy="12"
                        r="9"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.8"
                    />
                `;

        toast.innerHTML = `
            <span
                class="toast__icon"
                aria-hidden="true"
            >
                <svg viewBox="0 0 24 24">
                    ${icon}
                </svg>
            </span>

            <span class="toast__content">
                <strong>
                    ${title}
                </strong>

                <span>
                    ${message}
                </span>
            </span>
        `;

        container.appendChild(toast);

        window.setTimeout(
            () => {
                toast.classList.add(
                    'removing'
                );

                window.setTimeout(
                    () => {
                        toast.remove();
                    },
                    350
                );
            },
            duration
        );
    }

    function clearFieldError(field) {
        if (!field) {
            return;
        }

        field.removeAttribute(
            'aria-invalid'
        );

        const wrapper =
            field.closest(
                '.form-field'
            );

        wrapper?.classList.remove(
            'error'
        );

        const error =
            wrapper?.querySelector(
                '.field-error'
            );

        if (error) {
            error.textContent = '';
        }
    }

    function setFieldError(
        field,
        message
    ) {
        if (!field) {
            return;
        }

        field.setAttribute(
            'aria-invalid',
            'true'
        );

        const wrapper =
            field.closest(
                '.form-field'
            );

        wrapper?.classList.add(
            'error'
        );

        const error =
            wrapper?.querySelector(
                '.field-error'
            );

        if (error) {
            error.textContent =
                message;
        }
    }

    function attachAutomaticErrorCleanup(
        fields
    ) {
        fields
            .filter(Boolean)
            .forEach(
                (field) => {
                    const eventName =
                        field.tagName ===
                        'SELECT'
                            ? 'change'
                            : 'input';

                    field.addEventListener(
                        eventName,
                        () => {
                            clearFieldError(
                                field
                            );
                        }
                    );
                }
            );
    }

    /* ==========================================================
       CALCULADORA FITNESS
       ========================================================== */

    function initializeCalculator() {
        const form =
            $('#calculatorForm');

        if (!form) {
            return;
        }

        const fields = {
            age:
                $('#calculatorAge', form),

            weight:
                $('#calculatorWeight', form),

            height:
                $('#calculatorHeight', form),

            activity:
                $('#calculatorActivity', form),

            goal:
                $('#calculatorGoal', form)
        };

        const emptyState =
            $('#calculatorEmptyState');

        const resultsContent =
            $('#calculatorResultsContent');

        const resetButton =
            $('#resetCalculatorButton');

        const recalculateButton =
            $('#recalculateButton');

        const outputs = {
            bmi:
                $('#bmiValue'),

            bmiClassification:
                $('#bmiClassification'),

            bmiIndicator:
                $('#bmiIndicator'),

            basal:
                $('#basalMetabolismValue'),

            maintenance:
                $('#maintenanceCaloriesValue'),

            goalLabel:
                $('#calorieGoalLabel'),

            goalValue:
                $('#calorieGoalValue')
        };

        if (
            Object
                .values(fields)
                .some(
                    (field) => !field
                )
        ) {
            return;
        }

        const getGender = () => {
            return $(
                'input[name="calculatorGender"]:checked',
                form
            )?.value || 'male';
        };

        const validateCalculator =
            () => {
                let firstInvalid =
                    null;

                Object
                    .values(fields)
                    .forEach(
                        clearFieldError
                    );

                const age =
                    parseNumber(
                        fields.age.value
                    );

                const weight =
                    parseNumber(
                        fields.weight.value
                    );

                const height =
                    parseNumber(
                        fields.height.value
                    );

                if (
                    !Number.isFinite(age) ||
                    age < 14 ||
                    age > 100
                ) {
                    setFieldError(
                        fields.age,
                        'Informe uma idade entre 14 e 100 anos.'
                    );

                    firstInvalid ||=
                        fields.age;
                }

                if (
                    !Number.isFinite(weight) ||
                    weight < 30 ||
                    weight > 350
                ) {
                    setFieldError(
                        fields.weight,
                        'Informe um peso entre 30 e 350 kg.'
                    );

                    firstInvalid ||=
                        fields.weight;
                }

                if (
                    !Number.isFinite(height) ||
                    height < 120 ||
                    height > 230
                ) {
                    setFieldError(
                        fields.height,
                        'Informe uma altura entre 120 e 230 cm.'
                    );

                    firstInvalid ||=
                        fields.height;
                }

                if (
                    !fields.activity.value
                ) {
                    setFieldError(
                        fields.activity,
                        'Selecione seu nível de atividade.'
                    );

                    firstInvalid ||=
                        fields.activity;
                }

                if (
                    !fields.goal.value
                ) {
                    setFieldError(
                        fields.goal,
                        'Selecione seu objetivo principal.'
                    );

                    firstInvalid ||=
                        fields.goal;
                }

                if (firstInvalid) {
                    firstInvalid.focus();

                    notify({
                        type: 'error',

                        title:
                            'Revise os dados',

                        message:
                            'Preencha corretamente os campos da calculadora.'
                    });

                    return null;
                }

                return {
                    gender:
                        getGender(),

                    age,

                    weight,

                    height,

                    activity:
                        parseNumber(
                            fields.activity
                                .value
                        ),

                    goal:
                        fields.goal.value
                };
            };

        const classifyBmi = (bmi) => {
            if (bmi < 18.5) {
                return 'Abaixo do peso';
            }

            if (bmi < 25) {
                return 'Peso adequado';
            }

            if (bmi < 30) {
                return 'Sobrepeso';
            }

            if (bmi < 35) {
                return 'Obesidade grau I';
            }

            if (bmi < 40) {
                return 'Obesidade grau II';
            }

            return 'Obesidade grau III';
        };

        const getGoalLabel =
            (goal) => {
                const labels = {
                    lose:
                        'Meta para emagrecimento',

                    maintain:
                        'Meta para manutenção',

                    gain:
                        'Meta para ganho de massa'
                };

                return (
                    labels[goal] ||
                    'Meta diária'
                );
            };

        const calculateResults =
            (data) => {
                const heightInMeters =
                    data.height / 100;

                const bmi =
                    data.weight /
                    (
                        heightInMeters **
                        2
                    );

                const genderConstant =
                    data.gender ===
                    'female'
                        ? -161
                        : 5;

                const basal =
                    (
                        10 *
                        data.weight
                    ) +
                    (
                        6.25 *
                        data.height
                    ) -
                    (
                        5 *
                        data.age
                    ) +
                    genderConstant;

                const maintenance =
                    basal *
                    data.activity;

                const goalCalories =
                    maintenance *
                    (
                        CONFIG
                            .goalAdjustments[
                                data.goal
                            ] ||
                        1
                    );

                return {
                    bmi,

                    classification:
                        classifyBmi(bmi),

                    basal,

                    maintenance,

                    goalCalories,

                    goalLabel:
                        getGoalLabel(
                            data.goal
                        )
                };
            };

        const renderResults =
            (results) => {
                if (outputs.bmi) {
                    outputs.bmi.textContent =
                        formatDecimal(
                            results.bmi,
                            1
                        );
                }

                if (
                    outputs
                        .bmiClassification
                ) {
                    outputs
                        .bmiClassification
                        .textContent =
                        results
                            .classification;
                }

                if (
                    outputs.bmiIndicator
                ) {
                    const indicatorPosition =
                        clamp(
                            (
                                (
                                    results.bmi -
                                    15
                                ) /
                                25
                            ) *
                            100,
                            1,
                            99
                        );

                    outputs
                        .bmiIndicator
                        .style.left =
                        `${indicatorPosition}%`;
                }

                if (outputs.basal) {
                    outputs.basal.textContent =
                        `${formatInteger(
                            results.basal
                        )} kcal`;
                }

                if (
                    outputs.maintenance
                ) {
                    outputs
                        .maintenance
                        .textContent =
                        `${formatInteger(
                            results
                                .maintenance
                        )} kcal`;
                }

                if (outputs.goalLabel) {
                    outputs
                        .goalLabel
                        .textContent =
                        results.goalLabel;
                }

                if (outputs.goalValue) {
                    outputs
                        .goalValue
                        .textContent =
                        `${formatInteger(
                            results
                                .goalCalories
                        )} kcal`;
                }

                if (emptyState) {
                    emptyState.hidden =
                        true;
                }

                if (resultsContent) {
                    resultsContent.hidden =
                        false;
                }
            };

        const resetCalculator =
            () => {
                form.reset();

                const defaultGender =
                    $(
                        'input[name="calculatorGender"][value="male"]',
                        form
                    );

                if (defaultGender) {
                    defaultGender.checked =
                        true;
                }

                Object
                    .values(fields)
                    .forEach(
                        clearFieldError
                    );

                if (resultsContent) {
                    resultsContent.hidden =
                        true;
                }

                if (emptyState) {
                    emptyState.hidden =
                        false;
                }

                if (
                    outputs.bmiIndicator
                ) {
                    outputs
                        .bmiIndicator
                        .style.left =
                        '0%';
                }

                fields.age.focus();
            };

        form.addEventListener(
            'submit',
            (event) => {
                event.preventDefault();

                const data =
                    validateCalculator();

                if (!data) {
                    return;
                }

                const results =
                    calculateResults(
                        data
                    );

                renderResults(
                    results
                );

                notify({
                    title:
                        'Cálculo concluído',

                    message:
                        'Suas estimativas foram atualizadas.'
                });

                resultsContent
                    ?.scrollIntoView({
                        behavior: 'smooth',
                        block: 'nearest'
                    });
            }
        );

        resetButton
            ?.addEventListener(
                'click',
                resetCalculator
            );

        recalculateButton
            ?.addEventListener(
                'click',
                () => {
                    fields.age.focus();

                    form.scrollIntoView({
                        behavior: 'smooth',
                        block: 'center'
                    });
                }
            );

        attachAutomaticErrorCleanup(
            Object.values(fields)
        );
    }

    /* ==========================================================
       ARMAZENAMENTO LOCAL
       ========================================================== */

    function normalizeStoredRecord(
        record
    ) {
        if (
            !record ||
            typeof record !==
                'object'
        ) {
            return null;
        }

        const date =
            String(
                record.date || ''
            );

        const weight =
            parseNumber(
                record.weight
            );

        if (
            !parseLocalDate(date) ||
            !Number.isFinite(weight)
        ) {
            return null;
        }

        const normalized = {
            id:
                String(
                    record.id ||
                    createRecordId()
                ),

            date,

            weight,

            waist:
                parseNumber(
                    record.waist
                ),

            chest:
                parseNumber(
                    record.chest
                ),

            arm:
                parseNumber(
                    record.arm
                ),

            thigh:
                parseNumber(
                    record.thigh
                ),

            createdAt:
                String(
                    record.createdAt ||
                    new Date()
                        .toISOString()
                ),

            updatedAt:
                String(
                    record.updatedAt ||
                    record.createdAt ||
                    new Date()
                        .toISOString()
                )
        };

        [
            'waist',
            'chest',
            'arm',
            'thigh'
        ].forEach(
            (metric) => {
                if (
                    !Number.isFinite(
                        normalized[metric]
                    )
                ) {
                    normalized[metric] =
                        null;
                }
            }
        );

        return normalized;
    }

    function loadRecords() {
        try {
            const raw =
                localStorage.getItem(
                    CONFIG.storageKey
                );

            if (!raw) {
                return [];
            }

            const parsed =
                JSON.parse(raw);

            const records =
                Array.isArray(parsed)
                    ? parsed
                    : parsed?.records;

            if (
                !Array.isArray(records)
            ) {
                return [];
            }

            return records
                .map(
                    normalizeStoredRecord
                )
                .filter(Boolean)
                .sort(
                    (a, b) =>
                        a.date.localeCompare(
                            b.date
                        )
                );
        } catch (error) {
            console.error(
                'Não foi possível carregar os registros:',
                error
            );

            notify({
                type: 'error',

                title:
                    'Histórico indisponível',

                message:
                    'Não foi possível acessar os dados salvos neste navegador.'
            });

            return [];
        }
    }

    function saveRecords() {
        try {
            localStorage.setItem(
                CONFIG.storageKey,

                JSON.stringify({
                    version:
                        CONFIG
                            .storageVersion,

                    records:
                        state.records
                })
            );

            return true;
        } catch (error) {
            console.error(
                'Não foi possível salvar os registros:',
                error
            );

            notify({
                type: 'error',

                title:
                    'Não foi possível salvar',

                message:
                    'Verifique se o armazenamento do navegador está disponível.'
            });

            return false;
        }
    }

    /* ==========================================================
       REGISTRO DE EVOLUÇÃO
       ========================================================== */

    function initializeProgressTracking() {
        const form =
            $('#progressForm');

        if (!form) {
            return;
        }

        const fields = {
            date:
                $('#progressDate', form),

            weight:
                $('#progressWeight', form),

            waist:
                $('#progressWaist', form),

            chest:
                $('#progressChest', form),

            arm:
                $('#progressArm', form),

            thigh:
                $('#progressThigh', form)
        };

        const clearHistoryButton =
            $('#clearProgressHistory');

        const filtersContainer =
            $('#progressPeriodFilters');

        const chartMetricSelect =
            $('#progressChartMetric');

        const historyBody =
            $('#progressHistoryBody');

        if (
            Object
                .values(fields)
                .some(
                    (field) => !field
                )
        ) {
            return;
        }

        const today =
            getTodayISO();

        fields.date.max =
            today;

        fields.date.value =
            today;

        state.records =
            loadRecords();

        const optionalRanges = {
            waist: [
                30,
                250,
                'Informe uma cintura entre 30 e 250 cm.'
            ],

            chest: [
                30,
                250,
                'Informe um peito entre 30 e 250 cm.'
            ],

            arm: [
                15,
                100,
                'Informe um braço entre 15 e 100 cm.'
            ],

            thigh: [
                20,
                150,
                'Informe uma coxa entre 20 e 150 cm.'
            ]
        };

        const validateProgressForm =
            () => {
                let firstInvalid =
                    null;

                Object
                    .values(fields)
                    .forEach(
                        clearFieldError
                    );

                const selectedDate =
                    parseLocalDate(
                        fields.date.value
                    );

                const todayDate =
                    parseLocalDate(
                        today
                    );

                const weight =
                    parseNumber(
                        fields.weight.value
                    );

                if (!selectedDate) {
                    setFieldError(
                        fields.date,
                        'Escolha uma data válida.'
                    );

                    firstInvalid ||=
                        fields.date;
                } else if (
                    selectedDate >
                    todayDate
                ) {
                    setFieldError(
                        fields.date,
                        'A data não pode estar no futuro.'
                    );

                    firstInvalid ||=
                        fields.date;
                }

                if (
                    !Number.isFinite(weight) ||
                    weight < 30 ||
                    weight > 350
                ) {
                    setFieldError(
                        fields.weight,
                        'Informe um peso entre 30 e 350 kg.'
                    );

                    firstInvalid ||=
                        fields.weight;
                }

                Object
                    .entries(
                        optionalRanges
                    )
                    .forEach(
                        ([
                            key,
                            range
                        ]) => {
                            const field =
                                fields[key];

                            const rawValue =
                                field.value
                                    .trim();

                            if (!rawValue) {
                                return;
                            }

                            const value =
                                parseNumber(
                                    rawValue
                                );

                            const [
                                minimum,
                                maximum,
                                message
                            ] = range;

                            if (
                                !Number.isFinite(
                                    value
                                ) ||
                                value < minimum ||
                                value > maximum
                            ) {
                                setFieldError(
                                    field,
                                    message
                                );

                                firstInvalid ||=
                                    field;
                            }
                        }
                    );

                if (firstInvalid) {
                    firstInvalid.focus();

                    notify({
                        type: 'error',

                        title:
                            'Revise o registro',

                        message:
                            'Corrija os campos destacados antes de salvar.'
                    });

                    return null;
                }

                return {
                    date:
                        fields.date.value,

                    weight,

                    waist:
                        fields.waist
                            .value
                            .trim()
                            ? parseNumber(
                                fields.waist
                                    .value
                            )
                            : null,

                    chest:
                        fields.chest
                            .value
                            .trim()
                            ? parseNumber(
                                fields.chest
                                    .value
                            )
                            : null,

                    arm:
                        fields.arm
                            .value
                            .trim()
                            ? parseNumber(
                                fields.arm
                                    .value
                            )
                            : null,

                    thigh:
                        fields.thigh
                            .value
                            .trim()
                            ? parseNumber(
                                fields.thigh
                                    .value
                            )
                            : null
                };
            };

        const resetProgressForm =
            () => {
                form.reset();

                fields.date.value =
                    getTodayISO();

                fields.date.max =
                    getTodayISO();

                Object
                    .values(fields)
                    .forEach(
                        clearFieldError
                    );
            };

        form.addEventListener(
            'submit',
            (event) => {
                event.preventDefault();

                const data =
                    validateProgressForm();

                if (!data) {
                    return;
                }

                const existingRecordIndex =
                    state.records
                        .findIndex(
                            (record) =>
                                record.date ===
                                data.date
                        );

                const timestamp =
                    new Date()
                        .toISOString();

                let action =
                    'created';

                if (
                    existingRecordIndex >=
                    0
                ) {
                    const existingRecord =
                        state.records[
                            existingRecordIndex
                        ];

                    state.records[
                        existingRecordIndex
                    ] = {
                        ...existingRecord,
                        ...data,
                        updatedAt:
                            timestamp
                    };

                    action =
                        'updated';
                } else {
                    state.records.push({
                        id:
                            createRecordId(),

                        ...data,

                        createdAt:
                            timestamp,

                        updatedAt:
                            timestamp
                    });
                }

                state.records.sort(
                    (a, b) =>
                        a.date.localeCompare(
                            b.date
                        )
                );

                if (!saveRecords()) {
                    return;
                }

                resetProgressForm();
                renderProgressDashboard();

                notify({
                    title:
                        action === 'updated'
                            ? 'Registro atualizado'
                            : 'Registro salvo',

                    message:
                        action === 'updated'
                            ? 'As medidas desta data foram substituídas.'
                            : 'Suas medidas foram adicionadas ao histórico.'
                });
            }
        );

        filtersContainer
            ?.addEventListener(
                'click',
                (event) => {
                    const button =
                        event.target
                            .closest(
                                'button[data-period]'
                            );

                    if (!button) {
                        return;
                    }

                    state.activePeriod =
                        button.dataset
                            .period ||
                        'all';

                    $$(
                        'button[data-period]',
                        filtersContainer
                    ).forEach(
                        (
                            filterButton
                        ) => {
                            filterButton
                                .classList
                                .toggle(
                                    'active',
                                    filterButton ===
                                    button
                                );
                        }
                    );

                    renderProgressDashboard();
                }
            );

        chartMetricSelect
            ?.addEventListener(
                'change',
                () => {
                    renderProgressChart(
                        getFilteredRecords()
                    );
                }
            );

        historyBody
            ?.addEventListener(
                'click',
                (event) => {
                    const deleteButton =
                        event.target
                            .closest(
                                '[data-delete-record]'
                            );

                    if (!deleteButton) {
                        return;
                    }

                    const recordId =
                        deleteButton
                            .dataset
                            .deleteRecord;

                    const record =
                        state.records
                            .find(
                                (item) =>
                                    item.id ===
                                    recordId
                            );

                    if (!record) {
                        return;
                    }

                    const confirmed =
                        window.confirm(
                            `Deseja excluir o registro de ${formatDate(
                                record.date
                            )}?`
                        );

                    if (!confirmed) {
                        return;
                    }

                    state.records =
                        state.records
                            .filter(
                                (item) =>
                                    item.id !==
                                    recordId
                            );

                    if (!saveRecords()) {
                        return;
                    }

                    renderProgressDashboard();

                    notify({
                        title:
                            'Registro excluído',

                        message:
                            'O item foi removido do seu histórico.'
                    });
                }
            );

        clearHistoryButton
            ?.addEventListener(
                'click',
                () => {
                    if (
                        !state.records
                            .length
                    ) {
                        notify({
                            type: 'error',

                            title:
                                'Histórico vazio',

                            message:
                                'Não há registros para apagar.'
                        });

                        return;
                    }

                    const confirmed =
                        window.confirm(
                            'Deseja apagar todo o histórico? Esta ação não poderá ser desfeita.'
                        );

                    if (!confirmed) {
                        return;
                    }

                    state.records = [];

                    if (!saveRecords()) {
                        return;
                    }

                    renderProgressDashboard();

                    notify({
                        title:
                            'Histórico apagado',

                        message:
                            'Todos os registros foram removidos deste navegador.'
                    });
                }
            );

        attachAutomaticErrorCleanup(
            Object.values(fields)
        );

        renderProgressDashboard();
    }

    function getFilteredRecords() {
        const records =
            [...state.records]
                .sort(
                    (a, b) =>
                        a.date.localeCompare(
                            b.date
                        )
                );

        if (
            state.activePeriod ===
            'all'
        ) {
            return records;
        }

        const numberOfDays =
            Number(
                state.activePeriod
            );

        if (
            !Number.isFinite(
                numberOfDays
            )
        ) {
            return records;
        }

        const cutoffDate =
            new Date();

        cutoffDate.setHours(
            12,
            0,
            0,
            0
        );

        cutoffDate.setDate(
            cutoffDate.getDate() -
            numberOfDays
        );

        return records.filter(
            (record) => {
                const recordDate =
                    parseLocalDate(
                        record.date
                    );

                return (
                    recordDate &&
                    recordDate >=
                    cutoffDate
                );
            }
        );
    }

    function formatMetricValue(
        value,
        unit
    ) {
        if (
            !Number.isFinite(value)
        ) {
            return '—';
        }

        return (
            `${formatDecimal(
                value,
                1
            )} ${unit}`
        );
    }

    function formatChange(
        firstValue,
        lastValue,
        unit
    ) {
        if (
            !Number.isFinite(
                firstValue
            ) ||
            !Number.isFinite(
                lastValue
            )
        ) {
            return (
                'Sem comparação disponível'
            );
        }

        const difference =
            lastValue -
            firstValue;

        if (
            Math.abs(difference) <
            0.05
        ) {
            return (
                'Sem alteração no período'
            );
        }

        const signal =
            difference > 0
                ? '+'
                : '−';

        return (
            `${signal}${formatDecimal(
                Math.abs(difference),
                1
            )} ${unit} no período`
        );
    }

    function getFirstAndLastValid(
        records,
        metric
    ) {
        const validRecords =
            records.filter(
                (record) =>
                    Number.isFinite(
                        record[metric]
                    )
            );

        if (
            !validRecords.length
        ) {
            return {
                first: null,
                last: null
            };
        }

        return {
            first:
                validRecords[0],

            last:
                validRecords[
                    validRecords.length -
                    1
                ]
        };
    }

    function renderProgressDashboard() {
        const filteredRecords =
            getFilteredRecords();

        renderProgressSummary(
            filteredRecords
        );

        renderProgressHistory(
            filteredRecords
        );

        renderProgressChart(
            filteredRecords
        );
    }

    function renderProgressSummary(
        records
    ) {
        const currentWeight =
            $('#summaryCurrentWeight');

        const weightChange =
            $('#summaryWeightChange');

        const currentWaist =
            $('#summaryCurrentWaist');

        const waistChange =
            $('#summaryWaistChange');

        const recordCount =
            $('#summaryRecordCount');

        const lastRecord =
            $('#summaryLastRecord');

        const weightRecords =
            getFirstAndLastValid(
                records,
                'weight'
            );

        const waistRecords =
            getFirstAndLastValid(
                records,
                'waist'
            );

        const latestRecord =
            records[
                records.length - 1
            ];

        if (currentWeight) {
            currentWeight.textContent =
                weightRecords.last
                    ? formatMetricValue(
                        weightRecords
                            .last
                            .weight,
                        'kg'
                    )
                    : '—';
        }

        if (weightChange) {
            weightChange.textContent =
                weightRecords.first &&
                weightRecords.last
                    ? formatChange(
                        weightRecords
                            .first
                            .weight,

                        weightRecords
                            .last
                            .weight,

                        'kg'
                    )
                    : 'Sem registros';
        }

        if (currentWaist) {
            currentWaist.textContent =
                waistRecords.last
                    ? formatMetricValue(
                        waistRecords
                            .last
                            .waist,
                        'cm'
                    )
                    : '—';
        }

        if (waistChange) {
            waistChange.textContent =
                waistRecords.first &&
                waistRecords.last
                    ? formatChange(
                        waistRecords
                            .first
                            .waist,

                        waistRecords
                            .last
                            .waist,

                        'cm'
                    )
                    : 'Sem registros';
        }

        if (recordCount) {
            recordCount.textContent =
                String(
                    records.length
                );
        }

        if (lastRecord) {
            lastRecord.textContent =
                latestRecord
                    ? `Último: ${formatDate(
                        latestRecord.date
                    )}`
                    : 'Nenhum registro';
        }
    }

    function renderProgressHistory(
        records
    ) {
        const historyBody =
            $('#progressHistoryBody');

        const historyCount =
            $('#progressHistoryCount');

        if (!historyBody) {
            return;
        }

        if (historyCount) {
            historyCount.textContent =
                `${records.length} ${
                    records.length === 1
                        ? 'registro'
                        : 'registros'
                }`;
        }

        if (!records.length) {
            historyBody.innerHTML = `
                <tr class="progress-history__empty">
                    <td colspan="7">
                        Nenhum registro foi encontrado para este período.
                    </td>
                </tr>
            `;

            return;
        }

        historyBody.innerHTML =
            [...records]
                .sort(
                    (a, b) =>
                        b.date.localeCompare(
                            a.date
                        )
                )
                .map(
                    (record) => `
                        <tr>
                            <td>
                                ${formatDate(
                                    record.date
                                )}
                            </td>

                            <td>
                                ${formatMetricValue(
                                    record.weight,
                                    'kg'
                                )}
                            </td>

                            <td>
                                ${formatMetricValue(
                                    record.waist,
                                    'cm'
                                )}
                            </td>

                            <td>
                                ${formatMetricValue(
                                    record.chest,
                                    'cm'
                                )}
                            </td>

                            <td>
                                ${formatMetricValue(
                                    record.arm,
                                    'cm'
                                )}
                            </td>

                            <td>
                                ${formatMetricValue(
                                    record.thigh,
                                    'cm'
                                )}
                            </td>

                            <td>
                                <button
                                    type="button"
                                    data-delete-record="${record.id}"
                                    aria-label="Excluir registro de ${formatDate(
                                        record.date
                                    )}"
                                    title="Excluir registro"
                                    style="
                                        display: inline-flex;
                                        align-items: center;
                                        justify-content: center;
                                        min-width: 36px;
                                        min-height: 36px;
                                        border: 1px solid rgba(255, 93, 112, 0.24);
                                        border-radius: 10px;
                                        background: rgba(255, 93, 112, 0.08);
                                        color: #ff5d70;
                                    "
                                >
                                    Excluir
                                </button>
                            </td>
                        </tr>
                    `
                )
                .join('');
    }

    function renderProgressChart(
        records
    ) {
        const canvas =
            $('#progressChart');

        const emptyState =
            $('#progressChartEmpty');

        const metricSelect =
            $('#progressChartMetric');

        if (
            !canvas ||
            !emptyState ||
            !metricSelect
        ) {
            return;
        }

        const metric =
            METRICS[
                metricSelect.value
            ]
                ? metricSelect.value
                : 'weight';

        const metricConfig =
            METRICS[metric];

        const validRecords =
            records.filter(
                (record) =>
                    Number.isFinite(
                        record[metric]
                    )
            );

        if (
            validRecords.length <
                CONFIG
                    .minimumChartRecords ||
            typeof window.Chart !==
                'function'
        ) {
            state.chart?.destroy();
            state.chart = null;

            canvas.hidden = true;
            emptyState.hidden = false;

            emptyState.textContent =
                typeof window.Chart !==
                'function'
                    ? 'O gráfico não pôde ser carregado. Verifique sua conexão com a internet.'
                    : 'Salve pelo menos dois registros com esta medida para visualizar a evolução.';

            return;
        }

        canvas.hidden = false;
        emptyState.hidden = true;

        const labels =
            validRecords.map(
                (record) => {
                    const date =
                        parseLocalDate(
                            record.date
                        );

                    return new Intl
                        .DateTimeFormat(
                            CONFIG.locale,
                            {
                                day:
                                    '2-digit',

                                month:
                                    'short'
                            }
                        )
                        .format(date);
                }
            );

        const values =
            validRecords.map(
                (record) =>
                    record[metric]
            );

        const primary =
            getCssVariable(
                '--color-primary',
                '#9eff00'
            );

        const textSoft =
            getCssVariable(
                '--color-text-soft',
                '#b4beb7'
            );

        const textMuted =
            getCssVariable(
                '--color-text-muted',
                '#77837b'
            );

        const border =
            getCssVariable(
                '--color-border',
                'rgba(255,255,255,0.08)'
            );

        state.chart?.destroy();

        state.chart =
            new window.Chart(
                canvas,
                {
                    type: 'line',

                    data: {
                        labels,

                        datasets: [
                            {
                                label:
                                    `${metricConfig.label} (${metricConfig.unit})`,

                                data:
                                    values,

                                borderColor:
                                    primary,

                                backgroundColor:
                                    'rgba(158, 255, 0, 0.10)',

                                pointBackgroundColor:
                                    primary,

                                pointBorderColor:
                                    '#071005',

                                pointBorderWidth:
                                    2,

                                pointRadius:
                                    4,

                                pointHoverRadius:
                                    6,

                                borderWidth:
                                    3,

                                tension:
                                    0.32,

                                fill:
                                    true
                            }
                        ]
                    },

                    options: {
                        responsive:
                            true,

                        maintainAspectRatio:
                            false,

                        interaction: {
                            mode:
                                'index',

                            intersect:
                                false
                        },

                        plugins: {
                            legend: {
                                display:
                                    false
                            },

                            tooltip: {
                                callbacks: {
                                    label(
                                        context
                                    ) {
                                        return (
                                            `${metricConfig.label}: ` +
                                            `${formatDecimal(
                                                context
                                                    .parsed
                                                    .y,
                                                1
                                            )} ` +
                                            metricConfig
                                                .unit
                                        );
                                    }
                                }
                            }
                        },

                        scales: {
                            x: {
                                grid: {
                                    color:
                                        border,

                                    drawBorder:
                                        false
                                },

                                ticks: {
                                    color:
                                        textMuted,

                                    maxRotation:
                                        0
                                }
                            },

                            y: {
                                beginAtZero:
                                    false,

                                grid: {
                                    color:
                                        border,

                                    drawBorder:
                                        false
                                },

                                ticks: {
                                    color:
                                        textSoft,

                                    callback(
                                        value
                                    ) {
                                        return (
                                            `${formatDecimal(
                                                Number(
                                                    value
                                                ),
                                                1
                                            )} ` +
                                            metricConfig
                                                .unit
                                        );
                                    }
                                }
                            }
                        }
                    }
                }
            );
    }

    /* ==========================================================
       INICIALIZAÇÃO
       ========================================================== */

    function initializeToolsPage() {
        initializeCalculator();
        initializeProgressTracking();
    }

    if (
        document.readyState ===
        'loading'
    ) {
        document.addEventListener(
            'DOMContentLoaded',
            initializeToolsPage,
            {
                once: true
            }
        );
    } else {
        initializeToolsPage();
    }
})();
