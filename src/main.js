//esse evento escuta o carregamento do DOM
document.addEventListener('DOMContentLoaded', function() {
    //pega todos os botões
    const buttons = document.querySelectorAll('[data-tab-button]');
//percorre os botões e pega o clik deles
    for (let i = 0; i < buttons.length; i++) {
        //pega o clique do botão que esta na posisao i do vetor
        buttons[i].addEventListener('click', function(botao) {
            const abaAlvo = botao.target.dataset.tabButton;
            const aba = document.querySelector(`[data-tab-id=${abaAlvo}]`);
            //chama a fucao escondeTodasAbas
            escondeTodasAbas();
            aba.classList.add('shows__list--is-active');
            removeBotaoAtivo();
            botao.target.classList.add('shows__tabs__button--is-active');   
            
    })
    }
})
//botao ativo
function removeBotaoAtivo() {
    const buttons = document.querySelectorAll('[data-tab-button]');
    
    for (let i = 0; i < buttons.length; i++) {
        buttons[i].classList.remove('shows__tabs__button--is-active');  
    }
}
/*pega as ul, remove a classe is-active, depois adiciona a abaAlve no lugar da is-active*/
function escondeTodasAbas() {
      //pega os elementos que contenham o data_tab_id
    const tabsContainer = document.querySelectorAll('[data-tab-id]');

    for (let i = 0; i < tabsContainer.length; i++) {
        //remove os elementos da classe shows__list--is-active
        tabsContainer[i].classList.remove('shows__list--is-active');
    }
}