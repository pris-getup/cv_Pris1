document.getElementById('toggleInfo').addEventListener('click',function(){

    const infoSection=document.querySelector('.info');

    if(infoSection.classList.contains('oculto')){
        infoSection.classList.remove('oculto');
        this.textContent='Ocultar Informacion Personal';

    }else{
        infoSection.classList.add('oculto')
        this.textContent="Mostrar Informacion Personal"
    }
});