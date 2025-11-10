class Livro {
    public titulo: string;
    public autor: string;
    public emprestado: boolean;

    constructor(titulo: string, autor: string) {
        this.titulo = titulo;
        this.autor = autor;
        this.emprestado = false;
    }

    public toString(): string {
        const status = this.emprestado ? "EMPRESTADO" : "DISPONÍVEL";
        return `['${this.titulo}' - ${this.autor}, Status: ${status}]`;
    }
}

class Biblioteca {
    private catalogo: Map<string, Livro>;

    constructor() {
        this.catalogo = new Map<string, Livro>();
    }

    public adicionarLivro(livro: Livro): void {
        if (this.catalogo.has(livro.titulo)) {
            console.log(`Aviso: Livro '${livro.titulo}' já existe.`);
        } else {
            this.catalogo.set(livro.titulo, livro);
            console.log(`Livro '${livro.titulo}' adicionado.`);
        }
    }

    public async emprestarLivro(titulo: string): Promise<void> {
        console.log(`\nTentando emprestar '${titulo}'...`);
        
        await new Promise<void>(resolve => setTimeout(resolve, 500)); 
        
        const livro: Livro | undefined = this.catalogo.get(titulo);

        if (!livro) {
            throw new Error(`Livro '${titulo}' não está no catálogo!`); 
        }

        if (livro.emprestado) {
            throw new Error(`Livro '${titulo}' já está emprestado! Não pode emprestar de novo.`);
        }
        
        livro.emprestado = true;
        console.log(`✅ Livro '${titulo}' emprestado com sucesso!`);
    }

    public async devolverLivro(titulo: string): Promise<void> {
        console.log(`\nTentando devolver '${titulo}'...`);
        
        await new Promise<void>(resolve => setTimeout(resolve, 300)); 

        const livro: Livro | undefined = this.catalogo.get(titulo);

        if (!livro) {
            throw new Error(`Livro '${titulo}' não está no catálogo! Não é possível devolver.`);
        }

        if (!livro.emprestado) {
            throw new Error(`Livro '${titulo}' já estava em estoque! Devolução desnecessária.`);
        }
        
        livro.emprestado = false;
        console.log(`✅ Livro '${titulo}' devolvido com sucesso!`);
    }

    public mostrarCatalogo(): void {
        console.log("\n--- Catálogo Atual ---");
        if (this.catalogo.size === 0) {
            console.log("Vazio.");
            return;
        }
        this.catalogo.forEach(livro => {
            console.log(livro.toString());
        });
        console.log("----------------------");
    }
}

async function main(): Promise<void> {
    const biblioteca = new Biblioteca();
    
    const livroA = new Livro("Trono de Vidro", "Sarah J Maas");
    const livroB = new Livro("A Corte de Espinhos e Rosas", "Sarah J Maas");
    
    biblioteca.adicionarLivro(livroA);
    biblioteca.adicionarLivro(livroB);
    biblioteca.mostrarCatalogo();

    // Cenário 1: Empréstimo OK
    try {
        await biblioteca.emprestarLivro(livroA.titulo);
    } catch (e: unknown) {
        console.error(`❌ ERRO ao emprestar: ${(e as Error).message}`);
    }

    // Cenário 2: Tentativa de emprestar livro já emprestado
    try {
        await biblioteca.emprestarLivro(livroA.titulo);
    } catch (e: unknown) {
        console.error(`❌ ERRO ao emprestar: ${(e as Error).message}`);
    }
        
    // Cenário 3: Tentativa de emprestar livro que não existe
    try {
        await biblioteca.emprestarLivro("Um Livro Inexistente");
    } catch (e: unknown) {
        console.error(`❌ ERRO ao emprestar: ${(e as Error).message}`);
    }
        
    biblioteca.mostrarCatalogo();

    // Cenário 4: Devolução OK
    try {
        await biblioteca.devolverLivro(livroA.titulo);
    } catch (e: unknown) {
        console.error(`❌ ERRO ao devolver: ${(e as Error).message}`);
    }

    // Cenário 5: Tentativa de devolver livro já disponível
    try {
        await biblioteca.devolverLivro(livroA.titulo);
    } catch (e: unknown) {
        console.error(`❌ ERRO ao devolver: ${(e as Error).message}`);
    }
        
    biblioteca.mostrarCatalogo();
}

main();
