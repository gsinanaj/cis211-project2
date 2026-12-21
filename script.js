"use strict";

const servicePrices = {
  classic: 30,
  fade: 35,
  beard: 20,
  shape: 15,
  kids: 25,
  combo: 45
};

const serviceNames = {
  classic: "Classic Haircut",
  fade: "Skin Fade",
  beard: "Beard Trim",
  shape: "Shape-Up",
  kids: "Kids Haircut",
  combo: "Haircut and Beard Combo"
};

const serviceTimes = {
  classic: 30,
  fade: 40,
  beard: 15,
  shape: 15,
  kids: 25,
  combo: 45
};

const estimateForm = document.getElementById("estimate-form");
const serviceSelect = document.getElementById("service");
const quantityInput = document.getElementById("quantity");
const estimateResult = document.getElementById("estimate-result");

const compareForm = document.getElementById("compare-form");
const firstService = document.getElementById("first-service");
const secondService = document.getElementById("second-service");
const compareResult = document.getElementById("compare-result");

function formatMoney(amount) {
  return "$" + amount.toFixed(2);
}

function calculateEstimate(event) {
  event.preventDefault();

  const service = serviceSelect.value;
  const rawQuantity = quantityInput.value.trim();

  if (service === "") {
    estimateResult.textContent = "Please select a service.";
    return;
  }

  if (rawQuantity === "") {
    estimateResult.textContent = "Please enter a quantity.";
    return;
  }

  const quantity = Number(rawQuantity);

  if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
    estimateResult.textContent = "Enter a whole number from 1 to 20.";
    return;
  }

  const total = servicePrices[service] * quantity;

  estimateResult.textContent = "Sample estimate: " + formatMoney(total);
}

function compareServices(event) {
  event.preventDefault();

  const first = firstService.value;
  const second = secondService.value;

  if (first === "" || second === "") {
    compareResult.textContent = "Please select two services.";
    return;
  }

  if (first === second) {
    compareResult.textContent = "Please select two different services.";
    return;
  }

  compareResult.textContent =
    serviceNames[first] + ": " +
    formatMoney(servicePrices[first]) + ", " +
    serviceTimes[first] + " minutes. " +
    serviceNames[second] + ": " +
    formatMoney(servicePrices[second]) + ", " +
    serviceTimes[second] + " minutes.";
}

function clearEstimate() {
  estimateResult.textContent = "";
}

function clearComparison() {
  compareResult.textContent = "";
}

estimateForm.addEventListener("submit", calculateEstimate);
compareForm.addEventListener("submit", compareServices);

serviceSelect.addEventListener("change", clearEstimate);
quantityInput.addEventListener("input", clearEstimate);

firstService.addEventListener("change", clearComparison);
secondService.addEventListener("change", clearComparison);
