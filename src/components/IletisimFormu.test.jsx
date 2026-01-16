import { afterEach, beforeEach, expect, test, describe } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import userEvent from '@testing-library/user-event';
import fs from 'fs';
import path from 'path';
import IletisimFormu from './IletisimFormu';
import { cleanup } from '@testing-library/react';

afterEach(() => {
  cleanup();
});

describe('Iletisim Formu', () => {
  beforeEach(() => {
    render(<IletisimFormu />);
  });
  test('[1] hata olmadan render ediliyor', () => {
    render(<IletisimFormu />);
    expect(true).toBe(true);
  });

  test('[2] iletişim formu headerı render ediliyor', () => {
    const header = screen.getByText('İletişim Formu');

    expect(header).toBeInTheDocument();
    expect(header).toBeTruthy();
    expect(header).toHaveTextContent('İletişim Formu');
  });

  test('[3] kullanıcı adını 5 karakterden az girdiğinde BİR hata mesajı render ediyor.', async () => {
    const name = screen.getByLabelText('Ad*');
    await userEvent.type(name, 'Emre');
    const errors = await screen.findAllByTestId('error');
    expect(errors).toHaveLength(1);
  });

  test('[4] kullanıcı inputları doldurmadığında ÜÇ hata mesajı render ediliyor.', async () => {
    const button = screen.getByRole('button');
    await userEvent.click(button);
    const error = await screen.findAllByTestId('error');
    expect(error).toHaveLength(3);
    //hiç bir alanı doldurmadan get by role ile butonu yakalayın
    //error mesajlarının to have lengthine bakarak kontrol edin
  });

  test('[5] kullanıcı doğru ad ve soyad girdiğinde ama email girmediğinde BİR hata mesajı render ediliyor.', async () => {
    const name = screen.getByTestId('name-input');
    await userEvent.type(name, 'Emre');
    const lastName = screen.getByTestId('lastName-input');
    await userEvent.type(lastName, 'Aydin');
    const error = await screen.findAllByTestId('error');
    expect(error).toHaveLength(1);
    //get by test id ile input alanlarını yakalayın
    //error mesajlarının to have lengthine bakarak kontrol edin
  });

  test('[6] geçersiz bir mail girildiğinde "Hata: email geçerli bir email adresi olmalıdır." hata mesajı render ediliyor', async () => {
    const email = screen.getByTestId('email-input');
    await userEvent.type(email, 'abc');

    const button = screen.getByTestId('submit-button');
    await userEvent.click(button);

    const error = await screen.findByText(
      'Hata: email geçerli bir email adresi olmalıdır.'
    );
    expect(error).toHaveTextContent(
      'Hata: email geçerli bir email adresi olmalıdır.'
    );
  });

  test('[7] soyad girilmeden gönderilirse "Hata: soyad gereklidir." mesajı render ediliyor', async () => {
    const name = screen.getByTestId('name-input');
    await userEvent.type(name, 'Emre');

    const email = screen.getByTestId('email-input');
    await userEvent.type(email, 'emre@example.com');

    const button = screen.getByTestId('submit-button');
    await userEvent.click(button);

    const hata = await screen.findByText('Hata: soyad gereklidir.');
    expect(hata).toBeInTheDocument();
  });

  test('[8] ad, soyad, email render ediliyor. mesaj bölümü doldurulmadığında hata mesajı render edilmiyor.', async () => {
    const name = screen.getByTestId('name-input');
    await userEvent.type(name, 'Emre');

    const lastName = screen.getByTestId('lastName-input');
    await userEvent.type(lastName, 'Aydin');

    const email = screen.getByTestId('email-input');
    await userEvent.type(email, 'emre@example.com');

    const button = screen.getByTestId('submit-button');
    await userEvent.click(button);
  });

  test('[9] form gönderildiğinde girilen tüm değerler render ediliyor.', async () => {
    const name = screen.getByTestId('name-input');
    await userEvent.type(name, 'Emre');

    const lastName = screen.getByTestId('lastName-input');
    await userEvent.type(lastName, 'Aydin');

    const email = screen.getByTestId('email-input');
    await userEvent.type(email, 'emre@example.com');

    const message = screen.getByTestId('message-input');
    await userEvent.type(message, 'deneme mesaji');

    const button = screen.getByTestId('submit-button');
    await userEvent.click(button);

    expect(name).toHaveValue('Emre');
    expect(lastName).toHaveValue('Aydin');
    expect(email).toHaveValue('emre@example.com');
    expect(message).toHaveValue('deneme mesaji');
  });
});

//

//

// BURADAN SONRASINA DOKUNMAYIN //
//
//
// (geri kalan fs/path kontrol kodları buraya aynen kalacak)

const testFile = fs
  .readFileSync(path.resolve(__dirname, './IletisimFormu.test.jsx'), 'utf8')
  .replaceAll(/(?:\r\n|\r|\n| )/g, '');
const tests = testFile.split("test('[");

test('Kontrol: IletisimFormu componenti import edilmiş.', async () => {
  expect(tests[0]).toContain('importIletisimFormufrom');
});

test('Kontrol: test[1] için render metodu kullanılmış', async () => {
  expect(tests[1]).toContain('render(<IletisimFormu');
});

test('Kontrol: test[2] için screen.getByText(...) kullanılmış', async () => {
  expect(tests[2]).toContain('screen.getByText(');
});

test('Kontrol: test[2] için .toBeInTheDocument() ile kontrol edilmiş', async () => {
  expect(tests[2]).toContain('.toBeInTheDocument()');
});

test('Kontrol: test[2] için .toBeTruthy() ile kontrol edilmiş', async () => {
  expect(tests[2]).toContain('.toBeTruthy()');
});

test('Kontrol: test[2] için .toHaveTextContent(...) ile kontrol edilmiş', async () => {
  expect(tests[2]).toContain('.toHaveTextContent(');
});

test('Kontrol: test[3] için screen.getByLabelText(...) kullanılmış', async () => {
  expect(tests[3]).toContain('screen.getByLabelText(');
});

test('Kontrol: test[3] için screen.findAllByTestId(...) kullanılmış', async () => {
  expect(tests[3]).toContain('screen.findAllByTestId(');
});

test('Kontrol: test[3] için findAllByTestId await ile kullanılmış', async () => {
  expect(tests[3]).toContain('awaitscreen.findAllByTestId');
});

test('Kontrol: test[3] için .toHaveLength(...) ile kontrol edilmiş', async () => {
  expect(tests[3]).toContain('.toHaveLength(1)');
});

test('Kontrol: test[4] için .getByRole(...) kullanılmış ', async () => {
  expect(tests[4]).toContain('screen.getByRole(');
});

test('Kontrol: test[4] için .toHaveLength(...) ile kontrol edilmiş', async () => {
  expect(tests[4]).toContain('.toHaveLength(3)');
});

test('Kontrol: test[5] için .getByTestId(...) kullanılmış', async () => {
  expect(tests[5]).toContain('screen.getByTestId(');
});

test('Kontrol: test[5] için .toHaveLength(...) ile kontrol edilmiş', async () => {
  expect(tests[5]).toContain('.toHaveLength(1)');
});

test('Kontrol: test[6] için .getByTestId(...) kullanılmış', async () => {
  expect(tests[6]).toContain('screen.getByTestId(');
});

test('Kontrol: test[6] için .toHaveTextContent(...) ile kontrol edilmiş', async () => {
  expect(tests[6]).toContain(').toHaveTextContent(');
});

test('Kontrol: test[7] için .findByText(...) await ile kullanılmış', async () => {
  expect(tests[7]).toContain('awaitscreen.findByText(');
});

test('Kontrol: test[7] için .toBeInTheDocument() ile kontrol edilmiş', async () => {
  expect(tests[7]).toContain(').toBeInTheDocument()');
});

test('Kontrol: tüm testlerde(test1 hariç) iletişim formu ayrı ayrı render edilmesi yerine beforeEach hooku kullılarak, render içinde yapılmış.', async () => {
  expect(tests[0]).toContain('beforeEach(()=>{');
  expect(tests[0]).toContain('render(<IletisimFormu/>)');
});
