export interface Opinion {
  readonly id: string;
  senderoId: string;
  autor: string;
  comentario: string;
  estrellas: 1 | 2 | 3 | 4 | 5;
}
