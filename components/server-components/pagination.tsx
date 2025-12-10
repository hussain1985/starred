import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination";

interface PaginateProps {
  currentPage: number;
  lastPage: number;
}

export function Paginate({ currentPage, lastPage = 5 }: PaginateProps) {
  const createPageUrl = (page: number) => `/jobs?page=${page}`;

  const generatePageNumbers = () => {
    if (lastPage <= 5) {
      return Array.from({ length: lastPage + 1 }, (_, i) => i);
    }
    const pages: Set<number> = new Set();
    pages.add(0);

    if (currentPage > 0) {
      pages.add(currentPage - 1);
    }
    if (currentPage < lastPage) {
      pages.add(currentPage + 1);
    }
    pages.add(currentPage);
    pages.add(lastPage);

    const sortedPages: (number | string)[] = Array.from(pages).sort(
      (a, b) => a - b
    );
    if (Number(sortedPages[1]) - Number(sortedPages[0]) > 1) {
      sortedPages.splice(1, 0, "ellipsis");
    }
    if (
      Number(sortedPages[sortedPages.length - 1]) -
        Number(sortedPages[sortedPages.length - 2]) >
      1
    ) {
      sortedPages.splice(sortedPages.length - 1, 0, "ellipsis");
    }
    return sortedPages;
  };

  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            href={currentPage > 0 ? createPageUrl(currentPage - 1) : "#"}
            className={
              currentPage === 0 ? "pointer-events-none opacity-50" : ""
            }
          />
        </PaginationItem>

        {generatePageNumbers().map((page, index) =>
          page === "ellipsis" ? (
            <PaginationItem key={`ellipsis-${index}`}>
              <PaginationEllipsis />
            </PaginationItem>
          ) : typeof page === "number" ? (
            <PaginationItem key={page}>
              <PaginationLink
                href={createPageUrl(page)}
                isActive={currentPage === page}
              >
                {page + 1}
              </PaginationLink>
            </PaginationItem>
          ) : null
        )}

        <PaginationItem>
          <PaginationNext
            href={currentPage < lastPage ? createPageUrl(currentPage + 1) : "#"}
            aria-disabled={currentPage === lastPage}
            className={
              currentPage === lastPage ? "pointer-events-none opacity-50" : ""
            }
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
}
