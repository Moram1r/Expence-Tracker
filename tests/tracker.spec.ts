import {test, expect, type Page} from '@playwright/test'
const seed = {id:'a',title:'Такси',amountKopecks:65000,category:'Транспорт',date:'2025-01-01T10:00:00Z'}
const shot = async (p:Page,name:string) => {
  if(process.env.SHOTS) await p.screenshot({path:'docs/'+name+'.png',fullPage:true,animations:'disabled'})
}
const submit=(p:Page)=>p.getByRole('button',{name:'Добавить расход'})
async function fill(p:Page) {
  await p.getByLabel(/Название расхода/).fill('Латте')
  await p.getByPlaceholder('0,00').fill('150,50')
  await p.getByRole('combobox').click()
  await p.getByRole('option',{name:'Кафе'}).click()
}
test.beforeEach(async({page})=>{
  await page.route('**/expenses',r=>r.fulfill(r.request().method()==='GET'?{json:[seed]}:{status:201,json:r.request().postDataJSON()}))
})
test('Форма и история',async({page:p})=>{
  await p.goto('/')
  await expect(submit(p)).toBeEnabled()
  await expect(p.getByText('Такси')).toBeVisible()
  await fill(p)
  await expect(p.getByRole('combobox')).toContainText('Кафе')
  await shot(p,'input')
})
test('Обязательные поля',async({page:p})=>{
  await p.goto('/')
  await submit(p).click()
  for(const s of ['Введите название расхода','Укажите сумму','Выберите категорию']) await expect(p.getByText(s)).toBeVisible()
  await shot(p,'validation')
})
for(const value of ['0','-1','1,234','abc']) test('Сумма '+value,async({page:p})=>{
  await p.goto('/')
  await fill(p)
  await p.getByPlaceholder('0,00').fill(value)
  await submit(p).click()
  await expect(p.getByText(/Сумма должна|Введите число/)).toBeVisible()
})
test('Загрузка и пустой ответ',async({page:p})=>{
  const gate=Promise.withResolvers<void>()
  await p.route('**/expenses',async r=>{await gate.promise;await r.fulfill({json:[]})})
  await p.goto('/')
  await expect(p.getByLabel('Загрузка расходов')).toBeVisible()
  await expect(submit(p)).toBeDisabled()
  await shot(p,'loading')
  gate.resolve()
  await expect(p.getByText(/Расходов пока нет/)).toBeVisible()
  await expect(p.getByText('0,00 ₽')).toBeVisible()
  await shot(p,'empty')
})
test('Ошибка чтения и повтор',async({page:p})=>{
  await p.route('**/expenses',r=>r.fulfill({status:500}),{times:1})
  await p.goto('/')
  await expect(p.getByText('Не удалось загрузить расходы')).toBeVisible()
  await shot(p,'error')
  await p.getByText('Повторить').click()
  await expect(p.getByText('Такси')).toBeVisible()
})
test('Ошибка сохранения и повтор',async({page:p})=>{
  await p.goto('/')
  await fill(p)
  await p.route('**/expenses',r=>r.fulfill({status:500}),{times:1})
  await submit(p).click()
  await expect(p.getByText(/Не удалось сохранить/)).toBeVisible()
  await expect(p.getByLabel(/Название расхода/)).toHaveValue('Латте')
  await submit(p).click()
  await expect(p.getByText('Латте')).toBeVisible()
})
for(const action of ['Enter','click']) test('Повтор '+action,async({page:p})=>{
  await p.goto('/')
  await fill(p)
  let count=0
  const gate=Promise.withResolvers<void>()
  await p.route('**/expenses',async r=>{count++;await gate.promise;await r.fallback()})
  if(action==='click') await submit(p).dblclick()
  else {
    await p.getByPlaceholder('0,00').press('Enter')
    await p.keyboard.press('Enter')
  }
  await expect(p.getByText('Добавляем…')).toBeDisabled()
  await shot(p,'sending')
  gate.resolve()
  await expect(p.getByText('Латте')).toBeVisible()
  expect(count).toBe(1)
})
test('Добавление и пересчёт',async({page:p})=>{
  await p.goto('/')
  await expect(p.getByRole('region',{name:'Всего расходов'})).toContainText('650,00 ₽')
  await fill(p)
  await submit(p).click()
  await expect(p.getByText('Расход успешно добавлен')).toBeVisible()
  await expect(p.getByText('Латте')).toBeVisible()
  await expect(p.getByText('800,50 ₽')).toBeVisible()
  await expect(p.getByLabel(/Название расхода/)).toHaveValue('')
  await shot(p,'success')
})
