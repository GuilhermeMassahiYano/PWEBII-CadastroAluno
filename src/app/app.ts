import { Component } from '@angular/core';

interface IAluno {
  nome: string;
  idade: number;
  curso: string;
  email: string;
  cidade: string;
}

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  nome: string = 'Maria Silva';
  idade: number = 18;
  curso: string = 'Informática';
  email: string = 'maria@email.com';
  cidade: string = 'São Paulo';

  alunos: IAluno[] = [];

  cadastrarAluno(): void {
    this.alunos.push({
      nome: this.nome.trim(),
      idade: this.idade,
      curso: this.curso,
      email: this.email,
      cidade: this.cidade
    });
    this.restaurarDados();
  }

  excluirAluno(indice: number): void {
    this.alunos.splice(indice, 1);
  }

  restaurarDados(): void {
    this.nome = 'Maria Silva';
    this.idade = 18;
    this.curso = 'Informática';
    this.email = 'maria@email.com';
    this.cidade = 'São Paulo';
  }
}
