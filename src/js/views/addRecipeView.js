import View from './View';
import icons from 'url:../../img/icons.svg'; // Parcel 2

const START_ROWS = 3;

class AddRecipeView extends View {
  // Messages have their own place, so an error doesn't delete what the user typed
  _parentElement = document.querySelector('.upload-status');
  _message = 'Recipe was successfully uploaded ;)';

  _form = document.querySelector('.upload');
  _ingredients = document.querySelector('.upload__ingredients');
  _window = document.querySelector('.add-recipe-window');
  _overlay = document.querySelector('.overlay');
  _btnOpen = document.querySelector('.nav__btn--add-recipe');
  _btnClose = document.querySelector('.btn--close-modal');
  _btnAddIngredient = document.querySelector('.upload__add-ingredient');

  constructor() {
    super();
    this._resetForm();
    this._addHandlerShowWindow();
    this._addHandlerHideWindow();
    this._addHandlerIngredients();
  }

  openWindow() {
    // The form is hidden after an upload, so the next recipe starts empty
    if (this._form.hidden) this._resetForm();
    this._overlay.classList.remove('hidden');
    this._window.classList.remove('hidden');
  }

  closeWindow() {
    this._overlay.classList.add('hidden');
    this._window.classList.add('hidden');
  }

  renderSpinner() {
    this._form.hidden = true;
    super.renderSpinner();
  }

  renderError(message) {
    this._form.hidden = false;
    super.renderError(message);
    this._window.scrollTop = 0;
  }

  _resetForm() {
    this._clear();
    this._form.reset();
    this._form.hidden = false;
    this._ingredients.innerHTML = '';
    for (let i = 0; i < START_ROWS; i++) this._addIngredientRow();
  }

  _addHandlerShowWindow() {
    this._btnOpen.addEventListener('click', this.openWindow.bind(this));
  }

  _addHandlerHideWindow() {
    this._btnClose.addEventListener('click', this.closeWindow.bind(this));
    this._overlay.addEventListener('click', this.closeWindow.bind(this));
  }

  _addHandlerIngredients() {
    this._btnAddIngredient.addEventListener('click', () => {
      this._addIngredientRow();
      this._ingredients.lastElementChild.querySelector('input').focus();
    });

    this._ingredients.addEventListener('click', (e) => {
      const btn = e.target.closest('.upload__remove-ingredient');
      if (!btn) return;
      btn.closest('.upload__ingredient').remove();
      this._updateRows();
      this._btnAddIngredient.focus();
    });

    this._ingredients.addEventListener('input', () => this._updateRows());
  }

  _addIngredientRow() {
    this._ingredients.insertAdjacentHTML(
      'beforeend',
      `
        <div class="upload__ingredient" role="group">
          <input name="quantity" type="text" placeholder="1/2" aria-label="Quantity"
            pattern="\\s*(\\d+(\\.\\d+)?|(\\d+\\s+)?\\d+/[1-9]\\d*)\\s*"
            title="Use a number such as 2, 0.5 or 1 1/2" />
          <input name="unit" type="text" placeholder="cup" aria-label="Unit" />
          <input name="description" type="text" placeholder="rice" aria-label="Ingredient"
            pattern=".*\\S.*" title="Write the name of the ingredient" />
          <button type="button" class="btn--tiny upload__remove-ingredient">
            <svg>
              <use href="${icons}#icon-minus-circle"></use>
            </svg>
          </button>
        </div>
      `
    );
    this._updateRows();
  }

  // The browser checks the fields itself. An empty row is fine, but not the first one
  _updateRows() {
    const rows = [...this._ingredients.children];

    rows.forEach((row, i) => {
      const [quantity, unit, description] = row.querySelectorAll('input');
      const btnRemove = row.querySelector('.upload__remove-ingredient');

      description.required =
        i === 0 || quantity.value.trim() !== '' || unit.value.trim() !== '';
      row.setAttribute('aria-label', `Ingredient ${i + 1}`);
      btnRemove.setAttribute('aria-label', `Remove ingredient ${i + 1}`);
      btnRemove.disabled = rows.length === 1;
    });
  }

  addHandlerUpload(handler) {
    this._form.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(this._form);
      const units = formData.getAll('unit');
      const descriptions = formData.getAll('description');

      handler({
        ...Object.fromEntries(formData),
        ingredients: formData.getAll('quantity').map((quantity, i) => ({
          quantity,
          unit: units[i],
          description: descriptions[i],
        })),
      });
    });
  }

  _generateMarkup() {}
}

export default new AddRecipeView();
