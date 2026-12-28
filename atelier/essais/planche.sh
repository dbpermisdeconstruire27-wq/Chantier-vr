python3 -c "
from PIL import Image
import os
im=Image.new('RGB',(3000,1860))
for i in range(9):
  if os.path.exists(f'n_{i+1}.png'): im.paste(Image.open(f'n_{i+1}.png'),(i%3*1000,i//3*620))
im.save('all.png')"
