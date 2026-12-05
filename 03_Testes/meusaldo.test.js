
const { test } = require('node:test');
const assert = require('node:assert/strict');

function calcularResumo(transacoes) {
    const receitas = transacoes
        .filter(t => t.tipo === 'receita')
        .reduce((total, t) => total + t.valor, 0);

    const despesas = transacoes
        .filter(t => t.tipo === 'despesa')
        .reduce((total, t) => total + t.valor, 0);

    const reservas = transacoes
        .filter(t => t.tipo === 'reserva')
        .reduce((total, t) => total + t.valor, 0);

    return {
        receitas,
        despesas,
        reservas,
        saldo: receitas - despesas - reservas
    };
}

function filtrarPorMes(transacoes, mes) {
    return transacoes.filter(t => t.data.slice(0, 7) === mes);
}

function validarData(data) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(data)) return false;

    const [ano, mes, dia] = data.split('-').map(Number);
    const dataObj = new Date(Date.UTC(ano, mes - 1, dia));

    return dataObj.getUTCFullYear() === ano &&
        dataObj.getUTCMonth() === mes - 1 &&
        dataObj.getUTCDate() === dia;
}

const transacoes = [
    { tipo: 'receita', valor: 2000, data: '2026-12-01' },
    { tipo: 'receita', valor: 300, data: '2026-12-05' },
    { tipo: 'despesa', valor: 150, data: '2026-12-02' },
    { tipo: 'despesa', valor: 400, data: '2026-11-10' },
    { tipo: 'reserva', valor: 200, data: '2026-12-03' }
];

test('Calcula corretamente as receitas', () => {
    assert.equal(calcularResumo(transacoes).receitas, 2300);
});

test('Calcula corretamente as despesas', () => {
    assert.equal(calcularResumo(transacoes).despesas, 550);
});

test('Calcula corretamente as reservas', () => {
    assert.equal(calcularResumo(transacoes).reservas, 200);
});

test('Calcula corretamente o saldo disponível', () => {
    assert.equal(calcularResumo(transacoes).saldo, 1550);
});

test('Identifica saldo negativo', () => {
    const resumo = calcularResumo([
        { tipo: 'receita', valor: 1000 },
        { tipo: 'despesa', valor: 1200 }
    ]);

    assert.equal(resumo.saldo, -200);
});

test('Filtra somente os lançamentos do mês selecionado', () => {
    const resultado = filtrarPorMes(transacoes, '2026-12');

    assert.equal(resultado.length, 4);
});

test('Não mistura lançamentos de meses diferentes', () => {
    const resultado = filtrarPorMes(transacoes, '2026-11');

    assert.equal(resultado.length, 1);
    assert.equal(resultado[0].valor, 400);
});

test('Aceita uma data válida', () => {
    assert.equal(validarData('2026-02-15'), true);
});

test('Rejeita uma data inexistente', () => {
    assert.equal(validarData('2026-02-31'), false);
});

test('Rejeita uma data em formato incorreto', () => {
    assert.equal(validarData('15/02/2026'), false);
});
