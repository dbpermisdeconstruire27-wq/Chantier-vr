rm -f q_*.jpg; timeout 500 node tg6.js "$1"; python3 -c "
from PIL import Image
import os
im=Image.new('RGB',(3072,2160))
for i in range(6):
  if os.path.exists(f'q_{i+1}.jpg'): im.paste(Image.open(f'q_{i+1}.jpg').resize((1536,1080)),(i%2*1536,i//2*1080)) if i<4 else 0
im.save('all.png')"
