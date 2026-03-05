import React, { useState } from 'react';
import styled from 'styled-components';
import { motion } from 'framer-motion';
import { FaImage, FaMapMarkerAlt, FaTag } from 'react-icons/fa';
import Button from './atoms/Button';
import { H3, Text } from './atoms/Typography';

const categories = [
  'Trending',
  'Rooms',
  'Iconic cities',
  'Mountains',
  'Castles',
  'Amazing pools',
  'Camping',
  'Farms',
  'Arctic',
  'Boats',
];

const FormContainer = styled.form`
  display: flex;
  flex-direction: column;
  gap: ${({ theme }) => theme.spacing.xl};
  max-width: 800px;
  margin: 0 auto;
`;

const FormSection = styled.div`
  background: ${({ theme }) => theme.colors.surface};
  padding: ${({ theme }) => theme.spacing.xl};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  border: 1px solid ${({ theme }) => theme.colors.border};
`;

const FormGroup = styled.div`
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

const Label = styled.label`
  display: block;
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  color: ${({ theme }) => theme.colors.text};
  font-weight: 600;
  font-size: 14px;
`;

const Input = styled.input`
  width: 100%;
  padding: 14px 16px;
  font-size: 16px;
  border: 2px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  background-color: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  outline: none;
  transition: all 0.3s ease;

  &:focus {
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 0 4px rgba(255, 56, 92, 0.1);
  }

  &::placeholder {
    color: ${({ theme }) => theme.colors.textSecondary};
  }
`;

const TextArea = styled.textarea`
  width: 100%;
  padding: 14px 16px;
  font-size: 16px;
  border: 2px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  background-color: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
  outline: none;
  transition: all 0.3s ease;
  resize: vertical;
  min-height: 120px;

  &:focus {
    border-color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0 0 0 4px rgba(255, 56, 92, 0.1);
  }
`;

const CharacterCount = styled.div`
  text-align: right;
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-top: 4px;
`;

const ImageUploadArea = styled.div`
  border: 2px dashed ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  padding: ${({ theme }) => theme.spacing.xl};
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    background: ${({ theme }) => theme.colors.surface};
  }

  input[type='file'] {
    display: none;
  }
`;

const ImagePreview = styled.div`
  margin-top: ${({ theme }) => theme.spacing.md};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  overflow: hidden;
  position: relative;

  img {
    width: 100%;
    max-height: 300px;
    object-fit: cover;
  }
`;

const CategoryGrid = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: ${({ theme }) => theme.spacing.sm};
`;

const CategoryChip = styled.button`
  padding: 10px 20px;
  border: 2px solid ${({ theme, selected }) => (selected ? theme.colors.primary : theme.colors.border)};
  border-radius: ${({ theme }) => theme.borderRadius.lg};
  background: ${({ theme, selected }) => (selected ? theme.colors.primary : 'transparent')};
  color: ${({ theme, selected }) => (selected ? 'white' : theme.colors.text)};
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.primary};
    transform: translateY(-2px);
  }
`;

const GridRow = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: ${({ theme }) => theme.spacing.lg};

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const SubmitButton = styled(Button)`
  width: 100%;
  background: ${({ theme }) => theme.gradients.primary};
  border: none;
  padding: 16px;
  font-size: 16px;
  font-weight: 600;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 20px rgba(102, 126, 234, 0.3);
  }
`;

const ListingForm = ({ onSubmit, initialData = {} }) => {
  const [formData, setFormData] = useState({
    title: initialData.title || '',
    description: initialData.description || '',
    price: initialData.price || '',
    location: initialData.location || '',
    country: initialData.country || '',
    category: initialData.category || [],
  });
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(initialData.image?.url || null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const toggleCategory = (cat) => {
    setFormData((prev) => ({
      ...prev,
      category: prev.category.includes(cat)
        ? prev.category.filter((c) => c !== cat)
        : [...prev.category, cat],
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData();

    // The backend expects fields under a 'listing' key
    for (const key in formData) {
      if (key === 'category') {
        formData[key].forEach((cat) => {
          data.append('listing[category][]', cat);
        });
      } else {
        data.append(`listing[${key}]`, formData[key]);
      }
    }

    if (image) {
      data.append('listing[image]', image);
    }

    onSubmit(data);
  };

  return (
    <FormContainer onSubmit={handleSubmit}>
      <FormSection>
        <H3 style={{ marginBottom: '24px' }}>Basic Information</H3>

        <FormGroup>
          <Label htmlFor="title">Property Title</Label>
          <Input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Beautiful beachfront villa..."
            required
          />
        </FormGroup>

        <FormGroup>
          <Label htmlFor="description">Description</Label>
          <TextArea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe your property in detail..."
            maxLength={1000}
            required
          />
          <CharacterCount>
            {formData.description.length} / 1000
          </CharacterCount>
        </FormGroup>
      </FormSection>

      <FormSection>
        <H3 style={{ marginBottom: '24px' }}>
          <FaImage style={{ marginRight: '8px' }} />
          Property Image
        </H3>

        <ImageUploadArea onClick={() => document.getElementById('imageInput').click()}>
          <input
            type="file"
            id="imageInput"
            accept="image/*"
            onChange={handleImageChange}
          />
          {!imagePreview && (
            <>
              <FaImage size={48} style={{ color: '#94a3b8', marginBottom: '16px' }} />
              <Text style={{ marginBottom: 0 }}>Click to upload an image</Text>
              <Text style={{ fontSize: '14px', marginBottom: 0, marginTop: '8px' }}>PNG, JPG up to 10MB</Text>
            </>
          )}
        </ImageUploadArea>

        {imagePreview && (
          <ImagePreview>
            <img src={imagePreview} alt="Preview" />
          </ImagePreview>
        )}
      </FormSection>

      <FormSection>
        <H3 style={{ marginBottom: '24px' }}>
          <FaTag style={{ marginRight: '8px' }} />
          Categories
        </H3>

        <Text style={{ fontSize: '14px', marginBottom: '16px' }}>Select all that apply</Text>
        <CategoryGrid>
          {categories.map((cat) => (
            <CategoryChip
              key={cat}
              type="button"
              selected={formData.category.includes(cat)}
              onClick={() => toggleCategory(cat)}
            >
              {cat}
            </CategoryChip>
          ))}
        </CategoryGrid>
      </FormSection>

      <FormSection>
        <H3 style={{ marginBottom: '24px' }}>
          <FaMapMarkerAlt style={{ marginRight: '8px' }} />
          Location & Pricing
        </H3>

        <GridRow>
          <FormGroup>
            <Label htmlFor="location">City/Location</Label>
            <Input
              type="text"
              id="location"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Goa"
              required
            />
          </FormGroup>

          <FormGroup>
            <Label htmlFor="country">Country</Label>
            <Input
              type="text"
              id="country"
              name="country"
              value={formData.country}
              onChange={handleChange}
              placeholder="India"
              required
            />
          </FormGroup>
        </GridRow>

        <FormGroup>
          <Label htmlFor="price">Price per Night (₹)</Label>
          <Input
            type="number"
            id="price"
            name="price"
            value={formData.price}
            onChange={handleChange}
            placeholder="5000"
            min="0"
            required
          />
        </FormGroup>
      </FormSection>

      <SubmitButton type="submit">
        {initialData.title ? 'Update Listing' : 'Create Listing'}
      </SubmitButton>
    </FormContainer>
  );
};

export default ListingForm;
