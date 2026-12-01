window.dataLayer = window.dataLayer || [];

const form = document.getElementById("lead-form");
const service = document.getElementById("service_type");
const time = document.getElementById("preferred_time_slot");
const email = document.getElementById("email");
const message = document.getElementById("form-message");
const submitButton = document.getElementById("submit-button");

let submitted = false;

document.querySelectorAll("[data-cta-location]")
    .forEach(function (cta) {
        cta.addEventListener("click", function () {
            window.dataLayer.push({
                event: "cta_click",
                cta_location: cta.dataset.ctaLocation
            });
        });
    });


let formStarted = false;

form.addEventListener("input", function () {
    if (!formStarted) {
        formStarted = true;

        window.dataLayer.push({
            event: "form_start",
            form_id: "lead-form"
        });
    }
});


// Wyświetlanie komunikatu
function showMessage(text, type) {
    message.textContent = text;
    message.className = type;
}

// Wyświetlanie błędu i wskazanie niepoprawnego pola
function showError(field, text) {
    field.setAttribute("aria-invalid", "true");
    showMessage(text, "error");
    field.focus();
}

// Obsługa formularza
form.addEventListener("submit", function (event) {

    // Zablokowanie rzeczywistego wysłania danych
    event.preventDefault();

    // Zabezpieczenie przed ponownym wysłaniem
    if (submitted) {
        return;
    }

    // Usunięcie poprzednich oznaczeń błędów
    [service, time, email].forEach(function (field) {
        field.removeAttribute("aria-invalid");
    });

    // Sprawdzenie rodzaju masażu
    if (service.value === "") {
        showError(service, "Wybierz rodzaj masażu.");
        return;
    }

    // Sprawdzenie preferowanej pory dnia
    if (time.value === "") {
        showError(time, "Wybierz preferowaną porę dnia.");
        return;
    }

    // Sprawdzenie adresu e-mail
    if (email.value.trim() === "" || !email.validity.valid) {
        showError(email, "Podaj poprawny adres e-mail.");
        return;
    }

    // Symulacja poprawnego wysłania formularza
    submitted = true;

    showMessage(
        "Demonstracja zakończona — dane nie zostały wysłane",
        "success"
    );

    window.dataLayer.push({
        event: "lead_success",
        form_id: "lead-form"
    });

    // Zablokowanie przycisku po sukcesie
    submitButton.disabled = true;
    submitButton.textContent = "Zgłoszenie zakończone";
});

// Aktywacja przycisku po przygotowaniu obsługi formularza
submitButton.disabled = false;
