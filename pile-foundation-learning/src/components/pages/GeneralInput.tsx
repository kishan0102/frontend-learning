function GeneralInput(
    { projectName, onProjectNameChange }:
        {
            projectName: string,
            onProjectNameChange: (projectName: string) => void
        }) {
    return (
        <section>
        <h2>General Input </h2>
            < input
    type = "text"
    value = { projectName }
    onChange = {(event) => onProjectNameChange(event.target.value)
}
                />
    < p > Project Name: { projectName } </p>
        </section>
        );
    }

export default GeneralInput;