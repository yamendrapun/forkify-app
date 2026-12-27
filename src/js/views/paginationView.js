import View from './View';
import icons from 'url:../../img/icons.svg'; // Parcel 2

class PaginationView extends View {
  _parentElement = document.querySelector('.pagination');

  addHandlerClick(handler) {
    this._parentElement.addEventListener('click', function (e) {
      const btn = e.target.closest('.btn--inline');
      if (!btn) return;

      const goToPage = +btn.dataset.goto;
      handler(goToPage);
    });
  }

  _generateMarkup() {
    const curPage = this._data.page;

    const numPages = Math.ceil(
      this._data.results.length / this._data.resultsPerPage
    );

    if (numPages <= 1) return '';

    return `
      ${curPage > 1 ? this._generateButton(curPage - 1, 'prev') : ''}
      <span class="pagination__count">Page ${curPage} of ${numPages}</span>
      ${curPage < numPages ? this._generateButton(curPage + 1, 'next') : ''}
    `;
  }

  _generateButton(page, direction) {
    const icon = `
      <svg class="search__icon">
        <use href="${icons}#icon-arrow-${
      direction === 'prev' ? 'left' : 'right'
    }"></use>
      </svg>
    `;

    return `
      <button data-goto="${page}" class="btn--inline pagination__btn--${direction}">
        ${direction === 'prev' ? icon : ''}
        <span>Page ${page}</span>
        ${direction === 'next' ? icon : ''}
      </button>
    `;
  }
}

export default new PaginationView();
