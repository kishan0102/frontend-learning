import type { ReactNode } from "react";

interface FormSectionProp {
    title: string;
    description?: string;
    children: ReactNode;
}

function FormSection({ title, description, children }: FormSectionProp) {
    return (
        <section className="form-card">
            <div className="form-card-header">
                <h3>{title}</h3>
                {description && <p>{description}</p>}
            </div>

            <div className="form-grid">{children}</div>
        </section>
    );
}
export default FormSection;
