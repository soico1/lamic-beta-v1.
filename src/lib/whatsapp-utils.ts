export const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('es-AR', {
        style: 'currency',
        currency: 'ARS',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(value);
};

export const getWhatsAppLink = (productName: string, productUrl: string) => {
    const phoneNumber = "5491147067264";
    const text = `Hola Lamic, me interesa la silla ${productName}. Vi el producto aquí: ${productUrl}. ¿Podrían asesorarme?`;
    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
};
