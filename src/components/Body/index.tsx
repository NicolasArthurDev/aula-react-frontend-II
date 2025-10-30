import "./style.css"

export default function Body() {

    const recipes = [
        {
    name: "Salmão Assado",
    ingredients: [
        { name: "Salmão", quantidade: 1, medida: "grande" },
        { name: "Pinoli", quantidade: 1, medida: "xícara" },
        { name: "Alface Manteiga", quantidade: 2, medida: "xícaras" },
        { name: "Abobrinha Amarela", quantidade: 1, medida: "média" },
        { name: "Azeite de Oliva", quantidade: 0.5, medida: "xícara" },
        { name: "Alho", quantidade: 3, medida: "dentes" },
    ],
    instructions: [
        "Preaqueça o forno a 180°C.",
        "Espalhe o azeite de oliva em uma assadeira de vidro.",
        "Adicione a abobrinha amarela e leve ao forno por 30 minutos.",
        "Adicione o salmão, o alho e os pinolis à assadeira.",
        "Asse por 15 minutos.",
        "Retire do forno. Adicione a alface e sirva.",
    ],
},
{
    name: "Tacos de Peixe",
    ingredients: [
        { name: "Peixe Branco", quantidade: 1, medida: "grande" },
        { name: "Queijo", quantidade: 1, medida: "xícara" },
        { name: "Alface Americana", quantidade: 2, medida: "xícaras" },
        { name: "Tomates", quantidade: 2, medida: "grandes" },
        { name: "Tortilhas", quantidade: 3, medida: "médias" },
    ],
    instructions: [
        "Grelhe o peixe até que esteja completamente cozido.",
        "Coloque o peixe sobre as 3 tortilhas.",
        "Cubra com alface, tomates e queijo.",
    ],
}
    ]

    return (
        <ul>
            {recipes.map(recipe => {
                return (
                <li className="item-receita">{recipe.name}</li>)
            })}
        </ul>
    )
};
