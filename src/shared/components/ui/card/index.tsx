/**
 * IMPORTS
 */
import { cardHeaderVariants, cardVariants } from "./card.variants";
import type { CardHeaderProps, CardProps } from "./interface";

const Card = ({ className, ...props }: CardProps) => {
  return <div className={cardVariants({ className })} {...props} />;
};

const CardHeader = ({ title, description, aside }: CardHeaderProps) => {
  const styles = cardHeaderVariants();

  return (
    <div className={styles.root()}>
      <div>
        <h2 className={styles.title()}>{title}</h2>
        {description ? <p className={styles.description()}>{description}</p> : null}
      </div>
      {aside}
    </div>
  );
};

/**
 * EXPORTS
 */
export { Card, CardHeader };
