import { expect, test } from 'vitest'
import { createDemoData } from '../data/demoData'
import { loadSchedule, resetSchedule, saveSchedule, STORAGE_KEY } from './storage'

test('persists edited state through a serialized storage round trip', () => {
  const state = createDemoData()
  state.shifts[4].employeeId = 'sara'
  saveSchedule(state)
  expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!)).toEqual(state)
  expect(loadSchedule()).toEqual(state)
})
test('reset restores a fresh seed and replaces saved changes', () => {
  const state = createDemoData()
  state.employees[0].available = false
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  expect(resetSchedule()).toEqual(createDemoData())
  expect(loadSchedule()).toEqual(createDemoData())
})
test('missing, corrupt and structurally invalid storage falls back to seed', () => {
  expect(loadSchedule()).toEqual(createDemoData())
  for (const value of ['not-json', '{}', '{"employees":[],"shifts":[{}]}']) {
    localStorage.setItem(STORAGE_KEY, value)
    expect(loadSchedule()).toEqual(createDemoData())
  }
})
