import React, { useState } from 'react';
import styled from 'styled-components';
import { FaExclamationTriangle, FaTimes } from 'react-icons/fa';
import { createPortal } from 'react-dom';

const Overlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  backdrop-filter: blur(4px);
`;

const ModalContainer = styled.div`
  background: #ffffff;
  border-radius: 16px;
  width: 90%;
  max-width: 480px;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  overflow: hidden;
  animation: modalEnter 0.3s ease-out;

  @keyframes modalEnter {
    from {
      opacity: 0;
      transform: scale(0.95);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }
`;

const Header = styled.div`
  background-color: #fef2f2;
  padding: 24px;
  display: flex;
  align-items: flex-start;
  gap: 16px;
  border-bottom: 1px solid #fee2e2;
`;

const IconWrapper = styled.div`
  background-color: #fee2e2;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  svg {
    color: #dc2626;
    font-size: 24px;
  }
`;

const HeaderContent = styled.div`
  flex: 1;

  h3 {
    margin: 0 0 8px 0;
    color: #991b1b;
    font-size: 18px;
    font-weight: 600;
  }

  p {
    margin: 0;
    color: #b91c1c;
    font-size: 14px;
    line-height: 1.5;
  }
`;

const Body = styled.div`
  padding: 24px;
`;

const WarningText = styled.p`
  margin: 0 0 20px 0;
  color: #4b5563;
  font-size: 14px;
  line-height: 1.5;

  strong {
    color: #111827;
    font-weight: 600;
  }
`;

const InputLabel = styled.label`
  display: block;
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: 500;
  color: #374151;
`;

const Input = styled.input`
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 14px;
  margin-bottom: 24px;
  outline: none;
  transition: border-color 0.2s;

  &:focus {
    border-color: #dc2626;
    box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.1);
  }
`;

const Footer = styled.div`
  background-color: #f9fafb;
  padding: 16px 24px;
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  border-top: 1px solid #e5e7eb;
`;

const Button = styled.button`
  padding: 10px 16px;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  border: none;

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const CancelButton = styled(Button)`
  background-color: #ffffff;
  border: 1px solid #d1d5db;
  color: #374151;

  &:hover:not(:disabled) {
    background-color: #f3f4f6;
  }
`;

const DeleteButton = styled(Button)`
  background-color: #dc2626;
  color: white;

  &:hover:not(:disabled) {
    background-color: #b91c1c;
  }
`;

const DeleteConfirmationModal = ({
    isOpen,
    onClose,
    onConfirm,
    itemName,
    itemType,
    loading
}) => {
    const [confirmationText, setConfirmationText] = useState('');

    if (!isOpen) return null;

    const isConfirmed = confirmationText === 'DELETE';

    const handleConfirm = () => {
        if (isConfirmed) {
            onConfirm();
        }
    };

    return createPortal(
        <Overlay onClick={onClose}>
            <ModalContainer onClick={e => e.stopPropagation()}>
                <Header>
                    <IconWrapper>
                        <FaExclamationTriangle />
                    </IconWrapper>
                    <HeaderContent>
                        <h3>Irreversible Action</h3>
                        <p>This action is permanent and cannot be undone. Please be certain before proceeding.</p>
                    </HeaderContent>
                </Header>

                <Body>
                    <WarningText>
                        You are about to delete the {itemType} <strong>"{itemName}"</strong>.
                        {itemType === 'User' && ' This will also delete all their Listings and Reviews.'}
                        {itemType === 'Listing' && ' This will also delete all associated Reviews.'}
                    </WarningText>

                    <InputLabel>
                        Type <strong>DELETE</strong> to confirm:
                    </InputLabel>
                    <Input
                        type="text"
                        value={confirmationText}
                        onChange={(e) => setConfirmationText(e.target.value)}
                        placeholder="DELETE"
                    />
                </Body>

                <Footer>
                    <CancelButton onClick={onClose} disabled={loading}>
                        Cancel
                    </CancelButton>
                    <DeleteButton
                        onClick={handleConfirm}
                        disabled={!isConfirmed || loading}
                    >
                        {loading ? 'Deleting...' : 'Delete Permanently'}
                    </DeleteButton>
                </Footer>
            </ModalContainer>
        </Overlay>,
        document.body
    );
};

export default DeleteConfirmationModal;
