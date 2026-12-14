import { describe, expect, it } from 'vitest'

import { contactMessage, formatPhone, projectMessage, whatsappUrl } from '@/lib/whatsapp'

// Teste de unidade: garante que qualquer jeito de digitar o número gera o mesmo link.
describe('whatsappUrl', () => {
  it('aceita o número com máscara e coloca o 55', () => {
    expect(whatsappUrl('(31) 99999-0000')).toBe('https://wa.me/5531999990000')
  })

  it('não duplica o 55 quando ele já vem no número', () => {
    expect(whatsappUrl('+55 31 99999-0000')).toBe('https://wa.me/5531999990000')
  })

  it('codifica a mensagem pronta', () => {
    expect(whatsappUrl('31999990000', 'Olá, vi seu portfólio')).toBe(
      'https://wa.me/5531999990000?text=Ol%C3%A1%2C%20vi%20seu%20portf%C3%B3lio',
    )
  })

  it('devolve null para número vazio ou incompleto', () => {
    expect(whatsappUrl('')).toBeNull()
    expect(whatsappUrl('99999')).toBeNull()
  })

  it('monta a mensagem pronta com o primeiro nome', () => {
    expect(contactMessage('Guilherme Mitter')).toMatch(/^Olá, Guilherme! Vi o seu site e quero o diagnóstico grátis/)
  })

  it('cita o projeto na mensagem da página de projeto', () => {
    expect(projectMessage('Guilherme Mitter', 'Escala 5x2')).toContain('"Escala 5x2"')
  })
})

describe('formatPhone', () => {
  it('escreve o número com DDD e traço, com ou sem o 55', () => {
    expect(formatPhone('31995100074')).toBe('(31) 99510-0074')
    expect(formatPhone('+55 31 99510-0074')).toBe('(31) 99510-0074')
    expect(formatPhone('3133334444')).toBe('(31) 3333-4444')
  })

  it('devolve null para número incompleto', () => {
    expect(formatPhone('99999')).toBeNull()
  })
})
