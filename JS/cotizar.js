document.getElementById("pago").addEventListener("change", function () {
    let valor = this.value;
    let cont = document.getElementById("pagoOpciones");

    if (valor === "tarjeta") {
        cont.innerHTML = `
            <div class="form__group">
                <label class="form__label">Tipo de Tarjeta</label>

                <div class="form__cards">

                    <label class="form__card">
                        <input type="radio" name="tarjeta" value="visa">
                        <img src="../MEDIA/bbva.webp"
                             class="form__card-logo">
                        <span>Visa</span>
                    </label>

                    <label class="form__card">
                        <input type="radio" name="tarjeta" value="mastercard">
                        <img src="../MEDIA/mastercard.jpg"
                             class="form__card-logo">
                        <span>Mastercard</span>
                    </label>

                    <label class="form__card">
                        <input type="radio" name="tarjeta" value="amex">
                        <img src="../MEDIA/america.png"
                             class="form__card-logo">
                        <span>Amex</span>
                    </label>

                </div>
            </div>
        `;
    }

    else if (valor === "efectivo") {
        cont.innerHTML = `
            <div class="form__info">
                <img src="../MEDIA/efectivo.webp" class="form__icon">
                <p>Pagarás en efectivo al momento de la entrega.</p>
            </div>
        `;
    }

    else if (valor === "financiado") {
        cont.innerHTML = `
            <div class="form__info">
                <img src="../MEDIA/financiado.png" class="form__icon">
                <p>Financiación mediante entidad bancaria autorizada.</p>
            </div>
        `;
    }

    else {
        cont.innerHTML = "";
    }
});


document.getElementById("carForm").addEventListener("submit", function (e) {
    e.preventDefault();

    alert("Un asesor lo llamará pronto. Gracias por su solicitud.");
});
