import { getSpecFieldsForCategory } from "../../config/categorySpecs";
import styles from "./ProductSpecificationsForm.module.css";

const ProductSpecificationsForm = ({
    category,
    attributes = {},
    onChange,
    errors = {},
}) => {
    const fields = getSpecFieldsForCategory(category);

    const handleValueChange = (name, value) => {
        onChange({
            ...attributes,
            [name]: value,
        });
    };

    const handleMultiSelectToggle = (fieldName, optionValue) => {
        const current = Array.isArray(attributes[fieldName]) ? attributes[fieldName] : [];
        const exists = current.includes(optionValue);
        const updated = exists
            ? current.filter((item) => item !== optionValue)
            : [...current, optionValue];
        handleValueChange(fieldName, updated);
    };

    return (
        <div className={styles.specSection}>
            <div className={styles.sectionHeaderRow}>
                <div className={styles.headingGroup}>
                    <span className={styles.accentBar} aria-hidden="true" />
                    <h2 className={styles.sectionTitle}>2. Product Specifications</h2>
                </div>
                {category && (
                    <span className={styles.categoryBadgePill}>
                        {category} Specs
                    </span>
                )}
            </div>

            {!category ? (
                <div className={styles.emptyCategoryPrompt}>
                    <span className={styles.promptDot} aria-hidden="true" />
                    <p>
                        Select a product category above to automatically load tailored specification fields.
                    </p>
                </div>
            ) : (
                <>
                    <div className={styles.categoryNotice}>
                        Configuring structured specifications for <strong>{category}</strong>.
                        Required fields are marked with <span className={styles.requiredMark}>*</span>.
                    </div>

                    <div className={styles.specGrid}>
                        {fields.map((field) => {
                            const fieldError = errors[field.name];
                            const value = attributes[field.name];
                            const isFullWidth = field.type === "multiselect";

                            return (
                                <div
                                    key={`${category}-${field.name}`}
                                    className={`${styles.fieldGroup} ${isFullWidth ? styles.fullWidth : ""}`}
                                >
                                    <label
                                        htmlFor={`spec-${field.name}`}
                                        className={styles.label}
                                    >
                                        <span>{field.label}</span>
                                        {field.unit && (
                                            <span className={styles.unitTag}>({field.unit})</span>
                                        )}
                                        {field.required && (
                                            <span className={styles.requiredMark}>*</span>
                                        )}
                                    </label>

                                    {/* SELECT DROPDOWN */}
                                    {field.type === "select" && (
                                        <select
                                            id={`spec-${field.name}`}
                                            name={field.name}
                                            className={`${styles.input} ${fieldError ? styles.inputError : ""}`}
                                            value={value || ""}
                                            onChange={(e) => handleValueChange(field.name, e.target.value)}
                                        >
                                            <option value="">-- Select {field.label} --</option>
                                            {field.options?.map((opt) => (
                                                <option key={opt} value={opt}>
                                                    {opt}
                                                </option>
                                            ))}
                                        </select>
                                    )}

                                    {/* NUMBER INPUT WITH OPTIONAL UNIT */}
                                    {field.type === "number" && (
                                        <div className={styles.unitInputWrapper}>
                                            <input
                                                id={`spec-${field.name}`}
                                                type="number"
                                                name={field.name}
                                                step={field.step || "any"}
                                                min={field.min ?? 0}
                                                placeholder={field.placeholder || ""}
                                                className={`${styles.input} ${field.unit ? styles.inputWithUnit : ""} ${fieldError ? styles.inputError : ""}`}
                                                value={value ?? ""}
                                                onChange={(e) =>
                                                    handleValueChange(
                                                        field.name,
                                                        e.target.value === "" ? "" : Number(e.target.value)
                                                    )
                                                }
                                            />
                                            {field.unit && (
                                                <span className={styles.inlineUnitPill}>{field.unit}</span>
                                            )}
                                        </div>
                                    )}

                                    {/* TEXT INPUT WITH OPTIONAL UNIT */}
                                    {field.type === "text" && (
                                        <div className={styles.unitInputWrapper}>
                                            <input
                                                id={`spec-${field.name}`}
                                                type="text"
                                                name={field.name}
                                                placeholder={field.placeholder || ""}
                                                className={`${styles.input} ${field.unit ? styles.inputWithUnit : ""} ${fieldError ? styles.inputError : ""}`}
                                                value={value || ""}
                                                onChange={(e) => handleValueChange(field.name, e.target.value)}
                                            />
                                            {field.unit && (
                                                <span className={styles.inlineUnitPill}>{field.unit}</span>
                                            )}
                                        </div>
                                    )}

                                    {/* CHECKBOX INPUT */}
                                    {field.type === "checkbox" && (
                                        <label
                                            htmlFor={`spec-${field.name}`}
                                            className={`${styles.checkboxCard} ${value ? styles.checkboxCardActive : ""}`}
                                        >
                                            <input
                                                id={`spec-${field.name}`}
                                                type="checkbox"
                                                checked={Boolean(value)}
                                                onChange={(e) => handleValueChange(field.name, e.target.checked)}
                                                className={styles.checkboxInput}
                                            />
                                            <span className={styles.checkboxLabelText}>
                                                {field.checkboxLabel || field.label}
                                            </span>
                                        </label>
                                    )}

                                    {/* MULTI-SELECT CHIPS */}
                                    {field.type === "multiselect" && (
                                        <div className={styles.multiSelectWrap}>
                                            {field.options?.map((opt) => {
                                                const selectedList = Array.isArray(value) ? value : [];
                                                const isSelected = selectedList.includes(opt);
                                                return (
                                                    <button
                                                        key={opt}
                                                        type="button"
                                                        onClick={() => handleMultiSelectToggle(field.name, opt)}
                                                        className={`${styles.multiChip} ${isSelected ? styles.multiChipActive : ""}`}
                                                        aria-pressed={isSelected}
                                                    >
                                                        <span>{isSelected ? "✓ " : "+ "}</span>
                                                        <span>{opt}</span>
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    )}

                                    {fieldError && (
                                        <span className={styles.errorText}>{fieldError}</span>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </>
            )}
        </div>
    );
};

export default ProductSpecificationsForm;
