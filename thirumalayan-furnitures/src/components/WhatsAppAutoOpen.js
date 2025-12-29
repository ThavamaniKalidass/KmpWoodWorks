import { useEffect } from 'react';

const WhatsAppAutoOpen = () => {
    useEffect(() => {
        const timer = setTimeout(() => {
            // Check if we've already opened it in this session to avoid annoyance
            if (!sessionStorage.getItem('whatsappAutoOpened')) {
                const phoneNumber = '+919345994347';
                const message = "Hello, I visited your wood works website and I am interested in modular kitchen, wardrobe, or interior wood work. Please share details and quotation.";
                const encodedMessage = encodeURIComponent(message);
                const url = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

                window.open(url, '_blank');
                sessionStorage.setItem('whatsappAutoOpened', 'true');
            }
        }, 3000); // 3 seconds delay

        return () => clearTimeout(timer);
    }, []);

    return null; // This component doesn't render anything visible
};

export default WhatsAppAutoOpen;
