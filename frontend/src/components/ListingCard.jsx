import React from 'react';
import styles from './ListingCard.module.css';
import { Link } from 'react-router-dom';

const ListingCard = ({ listing }) => {
  return (
    <Link to={`/listings/${listing._id}`} className={styles.listingLink}>
      <div className={styles.card}>
        <img src={listing.image.url} className={styles.cardImgTop} alt={listing.title} />
        <div className={styles.cardBody}>
          <p className={styles.cardTitle}>{listing.title}</p>
          <p className={styles.cardPrice}>
            &#8377; {listing.price.toLocaleString('en-IN')} / night
          </p>
        </div>
      </div>
    </Link>
  );
};

export default ListingCard;
