import os
import glob

html_files = glob.glob('*.html')

old_nav = '''            <nav class="nav-menu">
                <a href="women.html">Women</a>
                <a href="men.html">Men</a>
                <a href="accessories.html">Accessories</a>
                <a href="shop.html">Shop All</a>
            </nav>'''

new_nav = '''            <nav class="nav-menu">
                <a href="index.html">Home</a>
                <a href="women.html">Women</a>
                <a href="men.html">Men</a>
                <a href="accessories.html">Accessories</a>
                <a href="login.html">Login</a>
            </nav>'''

for f in html_files:
    with open(f, 'r', encoding='utf-8') as file:
        content = file.read()
    
    if old_nav in content:
        content = content.replace(old_nav, new_nav)
        with open(f, 'w', encoding='utf-8') as file:
            file.write(content)
        print(f'Updated {f}')
    else:
        print(f'Nav not found in {f}')
