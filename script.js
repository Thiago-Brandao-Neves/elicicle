const descricoes = {
    urban: "A Elecicle Urban é perfeita para quem busca praticidade, economia e conforto no dia a dia. Com design moderno e funcional, ela oferece uma experiência de mobilidade ágil, ideal para deslocamentos urbanos.",

    sport: "A Elecicle Sport combina potência, desempenho e estilo em um único veículo. Seu design esportivo proporciona uma aparência marcante.",

    street: "Com visual moderno e cores marcantes, a Elecicle Street foi desenvolvida para quem gosta de unir estilo e praticidade.",

    classic: "A Elecicle Classic traz um visual inspirado no estilo clássico das scooters, combinado com a praticidade da tecnologia elétrica.",

    city: "A Elecicle City é uma solução compacta e prática para pequenos deslocamentos. Com estrutura leve e design moderno.",

    go: "A Elecicle Go chegou para transformar sua maneira de se locomover! Com design moderno, visual esportivo e proposta econômica."
};


function mostrarDescricao(event, id){
    event.preventDefault();

    const descricao = document.getElementById(id);

    descricao.innerText = descricoes[id];

    descricao.classList.toggle("ativa");
}