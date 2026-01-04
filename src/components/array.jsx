import "../components/Array.css"
const Array = () => {
    const plants = [
        {
            title: "Essentail",
            price: "$12/mo",
            color: "blue",
        },
        {
            title: "Essentail",
            price: "$12/mo",
            color: "red",
        },
        {
            title: "Essentail",
            price: "$12/mo",
            color: "purple",
        },
    ];
    return (
        <>
            <div className="container">
                {plants.map((plan, index) => (
                    <div key={index} className={`card ${plan.color}`}>
                        <h3>{plan.title}</h3>
                        <h1>{plan.price}</h1>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsa, inventore.

                        </p>
                        <button>Deuschland</button>
                    </div>
                ))}
            </div>

        </>
    )
}
export default Array