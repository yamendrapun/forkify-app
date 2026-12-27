import View from './View';
import icons from 'url:../../img/icons.svg';
import { escapeHTML, formatQuantity } from '../helpers.js';

class ShoppingListView extends View {
  _parentElement = document.querySelector('.shopping__content');
  _errorMessage =
    'Your shopping list is empty. Open a recipe and add its ingredients ;)';

  _window = document.querySelector('.shopping');
  _btnOpen = document.querySelector('.nav__btn--shopping');
  _btnClose = document.querySelector('.shopping__close');
  _count = document.querySelector('.nav__count');

  constructor() {
    super();
    this._btnOpen.addEventListener('click', () => this._window.showModal());
    this._btnClose.addEventListener('click', () => this._window.close());
    // The content covers the window, so a click on the window itself is outside
    this._window.addEventListener('click', (e) => {
      if (e.target === this._window) this._window.close();
    });
  }

  renderCount(items) {
    const left = items.filter((item) => !item.checked).length;
    this._count.textContent = left ? `(${left})` : '';
  }

  addHandlerCheck(handler) {
    this._parentElement.addEventListener('change', (e) =>
      handler(+e.target.dataset.index, e.target.checked)
    );
  }

  addHandlerDelete(handler) {
    this._parentElement.addEventListener('click', (e) => {
      const btn = e.target.closest('.shopping__delete');
      if (!btn) return;
      handler(+btn.dataset.index);
      this._btnClose.focus();
    });
  }

  addHandlerClear(handler) {
    this._parentElement.addEventListener('click', (e) => {
      if (!e.target.closest('.shopping__clear')) return;
      handler();
      this._btnClose.focus();
    });
  }

  _generateMarkup() {
    return `
      <ul class="shopping__list">
        ${this._data.map(this._generateMarkupItem).join('')}
      </ul>
      <button class="btn--inline shopping__clear">
        <span>Clear the list</span>
      </button>
    `;
  }

  _generateMarkupItem(item, index) {
    const text = escapeHTML(
      [formatQuantity(item.quantity), item.unit, item.description]
        .filter(Boolean)
        .join(' ')
    );

    return `
      <li class="shopping__item">
        <label class="shopping__label">
          <input type="checkbox" data-index="${index}" ${
      item.checked ? 'checked' : ''
    } />
          <span>${text}</span>
        </label>
        <button class="btn--tiny shopping__delete" data-index="${index}" aria-label="Remove ${text}">
          <svg>
            <use href="${icons}#icon-minus-circle"></use>
          </svg>
        </button>
      </li>
    `;
  }
}

export default new ShoppingListView();
