function Calculadora() {
    this.display = document.querySelector('.display');

    this.inicia = () => {
        this.capturaCliques();
        this.capturaEnter();
    }

    this.capturaEnter = () => {
        document.addEventListener('keypress', e => {
            if(e.key === 'Enter') {
                e.preventDefault();
                this.realizaConta();
            }
        });
    }

    this.capturaCliques = () => {
        document.addEventListener('click', e => {
           const el = e.target;
           if(el.classList.contains('btn-num')) this.addNumDisplay(el);
           if(el.classList.contains('btn-clear')) this.clear();
           if(el.classList.contains('btn-del')) this.del();
           if(el.classList.contains('btn-eq')) this.realizaConta();
        });
    }

    this.addNumDisplay = el => this.display.value += el.innerText;

    this.clear = () => this.display.value = '';

    this.del = () => this.display.value = this.display.value.slice(0, -1);

    this.realizaConta = () => {
        try {
            const conta = eval(this.display.value);
            this.display.value = conta;
        } catch (error) {
            this.display.value = 'Erro';
        }
    };

}
const calculadora = new Calculadora();
calculadora.inicia();
