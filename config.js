// Configuração do app. O clientId vem do registro do app na Microsoft (portal.azure.com →
// Registros de aplicativo). Não é segredo: só identifica o app no login.
window.CEL_CONFIG = {
  clientId: "",
  tenant: "consumers",                 // contas Microsoft pessoais (Outlook/Hotmail/OneDrive pessoal)
  pasta: "Sistema Financeiro - Celular" // pasta na raiz do OneDrive (ou atalho dela, para quem recebeu o compartilhamento)
};
