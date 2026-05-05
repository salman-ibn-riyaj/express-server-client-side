import {CircleDollar} from "@gravity-ui/icons";
import {Card, Link} from "@heroui/react";

const ProductCard = ({product}) => {
    return (
        <Card className="">
      <CircleDollar aria-label="Dollar sign icon" className="text-primary size-6" role="img" />
      <Card.Header>
        <Card.Title className="text-red-500 font-bold text-2xl">{product.name}</Card.Title>
        <Card.Description>
          {product.price}
        </Card.Description>
      </Card.Header>
      
    </Card>
    );
};

export default ProductCard;