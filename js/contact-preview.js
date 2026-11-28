"use strict";

const form = document.querySelector("#contact-form");
const preview = document.querySelector("#message-preview");
const status = document.querySelector("#form-status");
const fields = [
  { input: form.elements.name, error: document.querySelector("#name-error"), label: "name" },
  { input: form.elements.email, error: document.querySelector("#email-error"), label: "email" },
  { input: form.elements.message, error: document.querySelector("#message-error"), label: "message" },
];

function validateField(field) {
  const value = field.input.value.trim();
  let error = "";
  if (!value) {
    error = `Please enter your ${field.label}.`;
  } else if (field.label === "email" && (field.input.validity.typeMismatch || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))) {
    error = "Please enter a valid email address, like name@example.com.";
  }
  field.error.textContent = error;
  field.error.hidden = !error;
  if (error) {
    field.input.setAttribute("aria-invalid", "true");
  } else {
    field.input.removeAttribute("aria-invalid");
  }
  return !error;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  preview.hidden = true;
  const invalidFields = fields.filter((field) => !validateField(field));
  if (invalidFields.length) {
    status.textContent = `Please correct ${invalidFields.length} ${invalidFields.length === 1 ? "field" : "fields"}. Nothing has been sent.`;
    invalidFields[0].input.focus();
    return;
  }
  fields.forEach((field) => {
    document.querySelector(`#preview-${field.label}`).textContent = field.input.value.trim();
  });
  status.textContent = "Your local preview is ready. Nothing has been sent or saved.";
  preview.hidden = false;
  preview.focus();
});

fields.forEach((field) => {
  field.input.addEventListener("input", () => {
    preview.hidden = true;
    status.textContent = "";
    if (field.input.hasAttribute("aria-invalid")) {
      validateField(field);
    }
  });
});

form.noValidate = true;
document.querySelector("#preview-button").disabled = false;
