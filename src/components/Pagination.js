import React from 'react';
import { Pagination as BootstrapPagination } from 'react-bootstrap';
import './Pagination.css';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  // Generate pagination items
  const renderPaginationItems = () => {
    const items = [];
    
    // Always show first page
    items.push(
      <BootstrapPagination.Item
        key="first"
        active={currentPage === 1}
        onClick={() => onPageChange(1)}
      >
        1
      </BootstrapPagination.Item>
    );
    
    // If there are many pages, add ellipsis
    if (currentPage > 3) {
      items.push(<BootstrapPagination.Ellipsis key="ellipsis-1" disabled />);
    }
    
    // Add pages around current page
    const startPage = Math.max(2, currentPage - 1);
    const endPage = Math.min(totalPages - 1, currentPage + 1);
    
    for (let i = startPage; i <= endPage; i++) {
      if (i !== 1 && i !== totalPages) { // Skip first and last pages as they are always shown
        items.push(
          <BootstrapPagination.Item
            key={i}
            active={currentPage === i}
            onClick={() => onPageChange(i)}
          >
            {i}
          </BootstrapPagination.Item>
        );
      }
    }
    
    // Add ellipsis if there are many pages
    if (currentPage < totalPages - 2) {
      items.push(<BootstrapPagination.Ellipsis key="ellipsis-2" disabled />);
    }
    
    // Always show last page if there's more than one page
    if (totalPages > 1) {
      items.push(
        <BootstrapPagination.Item
          key="last"
          active={currentPage === totalPages}
          onClick={() => onPageChange(totalPages)}
        >
          {totalPages}
        </BootstrapPagination.Item>
      );
    }
    
    return items;
  };

  return (
    <div className="pagination-wrapper">
      <BootstrapPagination>
        <BootstrapPagination.Prev
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
        />
        
        {renderPaginationItems()}
        
        <BootstrapPagination.Next
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
        />
      </BootstrapPagination>
    </div>
  );
};

export default Pagination;