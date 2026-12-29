const bookingForm = document.getElementById("booking-form");
if (bookingForm) {
    bookingForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const name = document.getElementById("client-name").value.trim();
        const phone = document.getElementById("client-phone").value.trim();
        const service = document.getElementById("client-service").value;

        const message =
            `Здравствуйте! Хочу записаться в ÉLÉGANCE.\n` +
            `Имя: ${name}\n` +
            `Телефон: ${phone}\n` +
            `Услуга: ${service}`;

        const vkWindow = window.open("https://vk.ru/slavefis", "_blank");

        try {
            await navigator.clipboard.writeText(message);

            document.getElementById("booking-message").textContent =
                "Заявка скопирована! Вставьте её в сообщение ВКонтакте и отправьте.";

        } catch (error) {
            document.getElementById("booking-message").textContent =
                "Не удалось скопировать заявку. Попробуйте ещё раз или скопируйте данные вручную.";
        }
    });
}





