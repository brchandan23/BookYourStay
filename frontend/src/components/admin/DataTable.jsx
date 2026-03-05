import React, { useState } from 'react';
import styled from 'styled-components';
import { FaSearch, FaChevronLeft, FaChevronRight, FaTrash, FaEllipsisV } from 'react-icons/fa';
import DeleteConfirmationModal from './DeleteConfirmationModal';

const TableContainer = styled.div`
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  overflow: hidden;
`;

const TableHeader = styled.div`
  padding: 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #e2e8f0;
`;

const Title = styled.h3`
  font-size: 18px;
  font-weight: 600;
  color: #0f172a;
  margin: 0;
`;

const SearchInput = styled.div`
  display: flex;
  align-items: center;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 8px 12px;
  width: 240px;

  svg {
    color: #94a3b8;
    margin-right: 8px;
  }

  input {
    border: none;
    background: transparent;
    outline: none;
    width: 100%;
    font-size: 14px;
  }
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
`;

const Th = styled.th`
  text-align: left;
  padding: 16px 24px;
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #64748b;
  background: #f8fafc;
  border-bottom: 1px solid #e2e8f0;
  cursor: pointer;
  user-select: none;

  &:hover {
    color: #0f172a;
  }
`;

const Tr = styled.tr`
  border-bottom: 1px solid #e2e8f0;
  transition: background-color 0.2s;

  &:hover {
    background-color: #f8fafc;
  }

  &:last-child {
    border-bottom: none;
  }
`;

const Td = styled.td`
  padding: 16px 24px;
  font-size: 14px;
  color: #334155;
`;

const Badge = styled.span`
  padding: 4px 8px;
  border-radius: 9999px;
  font-size: 12px;
  font-weight: 500;
  
  ${({ $status }) => {
    switch ($status) {
      case 'active':
        return 'background: #dcfce7; color: #166534;';
      case 'banned':
        return 'background: #fee2e2; color: #991b1b;';
      case 'pending':
        return 'background: #fef9c3; color: #854d0e;';
      default:
        return 'background: #f1f5f9; color: #475569;';
    }
  }}
`;

const Pagination = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  border-top: 1px solid #e2e8f0;
`;

const PageButton = styled.button`
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 8px 12px;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  background: #ffffff;
  color: #64748b;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.2s;

  &:hover:not(:disabled) {
    background: #f8fafc;
    color: #0f172a;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const ActionButton = styled.button`
  background: none;
  border: none;
  color: #94a3b8;
  cursor: pointer;
  padding: 8px;
  border-radius: 4px;
  transition: all 0.2s;
  
  &:hover {
    color: #dc2626;
    background-color: #fee2e2;
  }
`;

const DataTable = ({
  title,
  columns,
  data,
  onSearch,
  onPageChange,
  currentPage,
  totalPages,
  loading,
  onDelete,
  itemType = 'Item'
}) => {
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [itemToDelete, setItemToDelete] = useState(null);

  const handleDeleteClick = (item) => {
    setItemToDelete(item);
    setDeleteModalOpen(true);
  };

  const handleConfirmDelete = () => {
    if (itemToDelete) {
      onDelete(itemToDelete._id);
      setDeleteModalOpen(false);
      setItemToDelete(null);
    }
  };

  return (
    <>
      <TableContainer>
        <TableHeader>
          <Title>{title}</Title>
          <SearchInput>
            <FaSearch />
            <input
              type="text"
              placeholder="Search..."
              onChange={(e) => onSearch(e.target.value)}
            />
          </SearchInput>
        </TableHeader>

        <div style={{ overflowX: 'auto' }}>
          <Table>
            <thead>
              <tr>
                {columns.map((col) => (
                  <Th key={col.key}>{col.label}</Th>
                ))}
                <Th>Actions</Th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <Td colSpan={columns.length + 1} style={{ textAlign: 'center' }}>Loading...</Td>
                </tr>
              ) : data.length === 0 ? (
                <tr>
                  <Td colSpan={columns.length + 1} style={{ textAlign: 'center' }}>No data found</Td>
                </tr>
              ) : (
                data.map((row) => (
                  <Tr key={row._id}>
                    {columns.map((col) => (
                      <Td key={`${row._id}-${col.key}`}>
                        {col.render ? col.render(row) : row[col.key]}
                      </Td>
                    ))}
                    <Td>
                      <ActionButton onClick={() => handleDeleteClick(row)} title="Delete">
                        <FaTrash />
                      </ActionButton>
                    </Td>
                  </Tr>
                ))
              )}
            </tbody>
          </Table>
        </div>

        <Pagination>
          <span style={{ fontSize: '14px', color: '#64748b' }}>
            Page {currentPage} of {totalPages}
          </span>
          <div style={{ display: 'flex', gap: '8px' }}>
            <PageButton
              disabled={currentPage === 1}
              onClick={() => onPageChange(currentPage - 1)}
            >
              <FaChevronLeft /> Previous
            </PageButton>
            <PageButton
              disabled={currentPage === totalPages}
              onClick={() => onPageChange(currentPage + 1)}
            >
              Next <FaChevronRight />
            </PageButton>
          </div>
        </Pagination>
      </TableContainer>

      <DeleteConfirmationModal
        isOpen={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        onConfirm={handleConfirmDelete}
        itemName={itemToDelete?.username || itemToDelete?.title || 'this item'}
        itemType={itemType}
        loading={loading}
      />
    </>
  );
};

export { Badge };
export default DataTable;
