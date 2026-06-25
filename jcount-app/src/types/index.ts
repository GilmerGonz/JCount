export interface Periodo {
  id: string;
  mes: number;
  año: number;
  congregacion: string;
  ciudad: string;
  saldo_inicial_a: number;
  created_at?: string;
}

export interface Transaccion {
  id: string;
  periodo_id: string;
  fecha: string;
  descripcion: string;
  categoria: string;
  ct: 'Recibido' | 'Principal' | 'Otra';
  entrada: number;
  salida: number;
  created_at?: string;
}

export interface Conciliacion {
  id: string;
  periodo_id: string;
  saldo_extracto_banco: number;
  cheques_en_transito: number;
  depositos_pendientes: number;
  ajustes: number;
  saldo_conciliado: number;
  created_at?: string;
}

export type Role = 'Siervo de Cuentas' | 'Secretario';

export interface User {
  id: string;
  email: string;
  role: Role;
  congregacion: string;
}