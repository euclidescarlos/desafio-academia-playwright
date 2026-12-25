import {When} from '../support/bdd.js';
import { BancoPage } from '../pages/BancoPage.js';
import { HomePage } from '../pages/HomePage.js';

When('clico no botão para ir à página do Banco QA', async ({page}) => {
  const homePage = new HomePage(page);
  await homePage.abrirDeposito();
  
});

When('deposito {int}', async ({page}, valor) => {
  const bancoPage = new BancoPage(page);
  await bancoPage.depositar(valor)
});