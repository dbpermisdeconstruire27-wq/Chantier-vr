cd /tmp/t; python3 mk.py eng.js x_en.js; MA=famille timeout 200 node x_en.js; python3 -c "
from PIL import Image
w=Image.new('RGB',(1400,1440))
for i in range(6): w.paste(Image.open(f'en{i}.jpg'),(700*(i%2),480*(i//2)))
w.save('en.png')"
