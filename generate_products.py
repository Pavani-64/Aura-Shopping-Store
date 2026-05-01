import os
import random
import json

def generate_products():
    base_dir = "images_women"
    
    mapping = {
        "frocks": "dresses",
        "jeans": "jeans",
        "tops": "tops",
        "night suits": "sleepwear",
        "cardigans": "outerwear"
    }

    products = []
    current_id = 1

    # Auto-generate Women's products from local folders
    if os.path.exists(base_dir):
        for folder_name in os.listdir(base_dir):
            folder_path = os.path.join(base_dir, folder_name)
            if os.path.isdir(folder_path):
                # Determine subcategory
                subcat_key = folder_name.lower()
                subcategory = mapping.get(subcat_key, subcat_key)
                
                for file_name in os.listdir(folder_path):
                    if file_name.lower().endswith(('.png', '.jpg', '.jpeg', '.webp', '.gif')):
                        file_path = os.path.join(folder_path, file_name).replace("\\", "/")
                        
                        # Generate name from filename
                        name_base = os.path.splitext(file_name)[0]
                        # Clean up name: remove generic words like download, numbers, dashes, underscores
                        clean_name = name_base.replace("-", " ").replace("_", " ").title()
                        if "Download" in clean_name or sum(c.isdigit() for c in clean_name) > 3:
                            clean_name = f"Stylish {subcategory.capitalize()} {current_id}"
                            
                        # Format the name a bit nicely, cap it at 30 chars
                        if len(clean_name) > 30:
                            clean_name = clean_name[:27] + "..."
                        
                        product = {
                            "id": current_id,
                            "name": clean_name.strip(),
                            "category": "women",
                            "subcategory": subcategory,
                            "price": random.randint(899, 2999),
                            "image": file_path
                        }
                        products.append(product)
                        current_id += 1

    # Retain existing Men and Accessories products (hardcoded to ensure they aren't lost)
    existing_others = [
        # Men (Online Images)
        {
            "id": current_id,
            "name": "Classic Leather Jacket",
            "category": "men",
            "subcategory": "jacket",
            "price": 3499,
            "image": "https://images.unsplash.com/photo-1551028719-00167b16eac5?ixlib=rb-4.0.3&w=600&q=80"
        },
        {
            "id": current_id + 1,
            "name": "Basic White Tee",
            "category": "men",
            "subcategory": "t-shirt",
            "price": 699,
            "image": "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&w=600&q=80"
        },
        {
            "id": current_id + 2,
            "name": "Blue Denim Jacket",
            "category": "men",
            "subcategory": "jacket",
            "price": 2599,
            "image": "https://images.unsplash.com/photo-1495105787522-5334e3ffa0e1?ixlib=rb-4.0.3&w=600&q=80"
        },
        # Accessories (Online Images)
        {
            "id": current_id + 3,
            "name": "Gold Chronograph Watch",
            "category": "accessories",
            "subcategory": "watch",
            "price": 4999,
            "image": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?ixlib=rb-4.0.3&w=600&q=80"
        },
        {
            "id": current_id + 4,
            "name": "Classic Aviator Sunglasses",
            "category": "accessories",
            "subcategory": "eyewear",
            "price": 1299,
            "image": "https://images.unsplash.com/photo-1511499767150-a48a237f0083?ixlib=rb-4.0.3&w=600&q=80"
        },
        {
            "id": current_id + 5,
            "name": "Leather Crossbody Bag",
            "category": "accessories",
            "subcategory": "bag",
            "price": 2199,
            "image": "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?ixlib=rb-4.0.3&w=600&q=80"
        }
    ]
    
    products.extend(existing_others)

    # Format as a javascript file
    js_content = "const products = [\n"
    for idx, p in enumerate(products):
        js_content += "    {\n"
        js_content += f"        id: {p['id']},\n"
        js_content += f"        name: \"{p['name']}\",\n"
        js_content += f"        category: \"{p['category']}\",\n"
        js_content += f"        subcategory: \"{p['subcategory']}\",\n"
        js_content += f"        price: {p['price']},\n"
        js_content += f"        image: \"{p['image']}\"\n"
        js_content += "    }"
        if idx < len(products) - 1:
            js_content += ",\n"
        else:
            js_content += "\n"
    js_content += "];\n"

    # Write to products.js
    with open("js/products.js", "w", encoding="utf-8") as f:
        f.write(js_content)

    print(f"Successfully generated js/products.js with {len(products)} total products.")

if __name__ == "__main__":
    generate_products()
