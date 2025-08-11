import { stringToColor } from './stringToColor';

export
  const stringAvatar = (name) => {
    const isColorLight = (color) => {
      const r = parseInt(color.slice(1, 3), 16);
      const g = parseInt(color.slice(3, 5), 16);
      const b = parseInt(color.slice(5, 7), 16);
      const brightness = (r * 299 + g * 587 + b * 114) / 1000;
      return brightness > 180;
    }

    return {
      sx: {
        bgcolor: stringToColor(name),
        color: isColorLight(stringToColor(name)) ? '#000000' : '#fff' // if the color is too white use text black,
      },
      children: `${name.split(' ')[0][0]}${name.split(' ')[1][0]}`,
    };
  }