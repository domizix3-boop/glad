/// <reference types="vite/client" />

// Ícones importados um a um: o pacote inteiro tem quase 2 mil arquivos e deixava o build lento.
declare module 'lucide-react/dist/esm/icons/*' {
  import type { LucideIcon } from 'lucide-react';
  const Icone: LucideIcon;
  export default Icone;
}
