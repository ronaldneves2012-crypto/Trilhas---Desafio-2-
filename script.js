const emailInput = document.querySelector('#email');
const emailRule = document.querySelector('#email-rule');

emailInput.addEventListener("input", () => {
    const value = emailInput.value;

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const emailIsValid = emailRegex.test(value);

    if (emailIsValid) {
        emailRule.classList.add("validRule");
        emailRule.classList.remove("invalidRule");
        emailInput.classList.remove('input-error');
        emailRule.textContent = '';
    } else {
        emailRule.classList.add("invalidRule");
        emailRule.classList.remove("validRule");
        emailInput.classList.add('input-error');
        emailRule.textContent = 'Insira um endereço de e-mail válido.';
    }
});

const phoneInput = document.querySelector('#phone');
const phoneRule = document.querySelector('#phone-rule');

phoneInput.addEventListener('input', () => {
    const digits = phoneInput.value.replace(/\D/g, '').slice(0, 11);

    let value = digits.replace(/^(\d{2})(\d)/, '($1) $2');
    value = value.replace(/(\d)(\d{4})$/, '$1-$2');

    phoneInput.value = value;

    if (digits.length === 10 || digits.length === 11) {
        phoneRule.textContent = '';
        phoneRule.classList.remove('invalidRule');
        phoneInput.classList.remove('input-error');
    } else {
        phoneRule.textContent = 'Insira um telefone válido com DDD.';
        phoneRule.classList.add('invalidRule');
        phoneInput.classList.add('input-error');
    }
});


// Validação do CPF
const cpfInput = document.querySelector('#cpf');
const cpfRule = document.querySelector('#cpf-rule');

function validarCPF(cpf) {
    cpf = cpf.replace(/\D/g, '');

    // Verifica a quantidade de números
    if (cpf.length !== 11) return false;

    // Impede CPFs com todos os números iguais
    if (/^(\d)\1{10}$/.test(cpf)) return false;

    // Calcula os dois dígitos verificadores
    for (let i = 9; i < 11; i++) {
        let soma = 0;

        for (let j = 0; j < i; j++) {
            soma += Number(cpf[j]) * (i + 1 - j);
        }

        let digito = (soma * 10) % 11;

        if (digito === 10) digito = 0;

        if (digito !== Number(cpf[i])) return false;
    }

    return true;
}

// Máscara e mensagem de validação do CPF
cpfInput.addEventListener('input', () => {
    const digits = cpfInput.value
        .replace(/\D/g, '')
        .slice(0, 11);

    cpfInput.value = digits
        .replace(/^(\d{3})(\d)/, '$1.$2')
        .replace(/^(\d{3}\.\d{3})(\d)/, '$1.$2')
        .replace(/^(\d{3}\.\d{3}\.\d{3})(\d)/, '$1-$2');

    if (validarCPF(digits)) {
        cpfRule.textContent = '';
        cpfRule.classList.remove('invalidRule');
        cpfInput.classList.remove('input-error');
    } else {
        cpfRule.textContent = 'Insira um CPF válido.';
        cpfRule.classList.add('invalidRule');
        cpfInput.classList.add('input-error');
    }
});
const birthInput = document.querySelector('#birth');
const birthRule = document.querySelector('#birth-rule');

const hoje = new Date();

const ano = hoje.getFullYear();
const mes = String(hoje.getMonth() + 1).padStart(2, '0');
const dia = String(hoje.getDate()).padStart(2, '0');

const dataAtual = `${ano}-${mes}-${dia}`;

birthInput.max = dataAtual;

birthInput.addEventListener('input', () => {
    if (!birthInput.value || birthInput.validity.badInput) {
        birthRule.textContent = 'Insira uma data válida.';
        birthRule.classList.add('invalidRule');
        birthInput.classList.add('input-error');

    } else if (birthInput.value > dataAtual) {
        birthRule.textContent = 'A data de nascimento não pode ser futura.';
        birthRule.classList.add('invalidRule');
        birthInput.classList.add('input-error');

    } else {
        birthRule.textContent = '';
        birthRule.classList.remove('invalidRule');
        birthInput.classList.remove('input-error');
    }
});
// Validação ao enviar o formulário
const form = document.querySelector('#registration-form');

form.addEventListener('submit', (event) => {
    event.preventDefault();

    // Executa as validações dos campos
    emailInput.dispatchEvent(new Event('input'));
    phoneInput.dispatchEvent(new Event('input'));
    cpfInput.dispatchEvent(new Event('input'));
    birthInput.dispatchEvent(new Event('input'));

    // Verifica se existem campos inválidos
    const camposInvalidos = form.querySelectorAll('.input-error');

    if (camposInvalidos.length > 0) {
        camposInvalidos[0].focus();
    }
});