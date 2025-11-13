document.getElementById("btnSubmit").addEventListener("click", function(e) {

	e.preventDefault();

	const distanceEl = document.getElementById("distance");
	const ageEl = document.getElementById("age");
	const risultatoBaseEl = document.getElementById("tariffa-base");
	const risultatoScontoEl = document.getElementById("sconto");
	const risultatoFinaleEl = document.getElementById("tariffa-scontata");

	const tariffaChilometrica = 0.21; //tariffa in €/km
	const distanzaKm = parseInt(distanceEl.value);

	console.log("====>", distanzaKm);

	if ( isNaN(distanzaKm) ) {
		return;
	}

	const tariffaBase = (distanzaKm * tariffaChilometrica).toFixed(2);
	let sconto = 0;

	if (ageEl.value == "junior") {
		sconto = tariffaBase * 0.20;
	} else if (ageEl.value == "silver") {
		sconto = tariffaBase * 0.40;
	}

	const tariffaScontata = (tariffaBase - sconto).toFixed(2);

	risultatoBaseEl.textContent = `${tariffaBase} €`;
	risultatoScontoEl.textContent = `Sconto applicato: ${sconto} €`;
	risultatoFinaleEl.textContent = `${tariffaScontata} €`;

	distanceEl.value = "";
	ageEl.value = "";

});

btnReset.addEventListener("click", function(event) {

	event.preventDefault();

	const distanceEl = document.getElementById("distance");
	const ageEl = document.getElementById("age");
	const risultatoBaseEl = document.getElementById("tariffa-base");
	const risultatoScontoEl = document.getElementById("sconto");
	const risultatoFinaleEl = document.getElementById("tariffa-scontata");

	//Resetta il calcolo precedente stampato in pagina
	risultatoBaseEl.textContent = "";
	risultatoScontoEl.textContent = "";
	risultatoFinaleEl.textContent = "";

	//Resetta gli input
	distanceEl.value = "";
	ageEl.value = "";

});