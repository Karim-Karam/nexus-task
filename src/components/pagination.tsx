type PaginationProps = {
    count: number;
    page: number;
    onChange: (newPage: number) => void;
};

export default function Pagination({ count, page, onChange }: PaginationProps) {
    const handlePrevious = () => {
        if (page > 1) {
            onChange(page - 1);
        }
    };

    const handleNext = () => {
        if (page < count) {
            onChange(page + 1);
        }
    };

    const getPageNumbers = () => {
        const MAX_PAGES_VISIBLE = 4;


        if (count <= MAX_PAGES_VISIBLE) {
            return Array.from({ length: count }, (_, i) => i + 1);
        }

        const pageNumbers = [];
        let startPage, endPage;

        if (page <= 2) {

            startPage = 1;
            endPage = MAX_PAGES_VISIBLE;
        } else if (page >= count - 1) {
            startPage = count - (MAX_PAGES_VISIBLE - 1);
            endPage = count;
        } else {
            startPage = page - 1;
            endPage = page + 2;
        }

        for (let i = startPage; i <= endPage; i++) {
            pageNumbers.push(i);
        }
        return pageNumbers;
    };


    const pageNumbers = getPageNumbers();

    return (
        <div className="pagination-container">
            <button
                className="page-arrow"
                onClick={() => onChange(1)}
                disabled={page === 1}
            >
                &laquo;
            </button>


            <button
                className="page-arrow"
                onClick={handlePrevious}
                disabled={page === 1}
            >
                &larr;
            </button>


            <div className="page-numbers">
                {pageNumbers.map((number) => (
                    <button
                        key={number}
                        className={`page-item ${page === number ? "active" : ""}`}
                        onClick={() => onChange(number)}
                    >
                        {number}
                    </button>
                ))}
            </div>


            <button
                className="page-arrow"
                onClick={handleNext}
                disabled={page === count}
            >
                &rarr;
            </button>


            <button
                className="page-arrow"
                onClick={() => onChange(count)}
                disabled={page === count}
            >
                &raquo;
            </button>
        </div>
    );
}