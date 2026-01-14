const $cardholder = document.querySelector("#cardholder");
const $carddholder = document.querySelector(".card-holder");
const $cardnumber = document.querySelector(".card-number");
const $neuille = document.querySelector("#neuille");

$cardholder.addEventListener("input", (e) => {
	$carddholder.textContent = e.currentTarget.value;

	if (e.currentTarget.value === "") {
		$carddholder.textContent = "Jane Appleseed";
	}
});

$neuille.addEventListener("input", (e) => {
	$cardnumber.textContent = e.currentTarget.value;
    if (e.currentTarget.value === "") {
		$cardnumber.textContent = "0000 0000 0000 0000";
	}
});
