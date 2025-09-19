class PilhaEldrin {
    //usamos uma lista para armazenar os elementos da pilha
    #items = [];

    //mantemos o controle do tamanho da pilha
    #tamanho = 0;

    adicionar(elemento) {
        //insere o elemento na posição atual do tamanho
        this.#items[this.#tamanho] = elemento;

        //incrementa o tamanho
        this.#tamanho++;
    }

    //remove e retorna o elemento ao topo da pilha
    remover() {
        //se a pilha estiver vazia retorne undefined
        if(this.#tamanho === 0) {
            return undefined;
        }
        //pega o item no topo da pilha
        const ultimoItem = this.#items[this.#tamanho - 1];

        //remove o item no topo
        delete this.#items[this.#tamanho - 1];

        //decrementa o tamanho da pilha
        this.#tamanho--;

        //retorna o item removido
        return ultimoItem;
    }

    //retorna o elemento no topo da pilha sem remove-lo
    topo() {
        //se a pilha estiver vazia, retorna undefined
        if(this.#tamanho === 0) {
            return undefined;
        }

        // retorna o item no topo
        return this.#items[this.#tamanho - 1];
    }

    //verifica se a pilha está vazia
    //verifica se o tamanho da pilha é zero
    estaVazia = () => this.#tamanho === 0; 
}

module.exports = PilhaEldrin;