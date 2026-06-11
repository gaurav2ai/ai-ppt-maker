const API_URL =
  process.env
    .NEXT_PUBLIC_API_URL ??
  "http://localhost:8000";

export const getImg = (
  img?: string,
) => {
  if (!img) return "";

  return img.startsWith("http")
    ? img
    : `${API_URL}${img}`;
};

export const makeSlideId = () => {
  return `slide-${Date.now()}-${Math.random()
    .toString(36)
    .substring(2, 9)}`;
};

export const getTypography = (
  title: string,
  points: string[],
) => {

  const titleLength =
    title.length;

  const pointsLength =
    points.join("").length;

  // 🎯 TITLE SIZE

  let titleSize =
    "text-5xl";

  if (titleLength > 80) {
    titleSize =
      "text-3xl";
  }

  else if (
    titleLength > 55
  ) {
    titleSize =
      "text-4xl";
  }

  // 🎯 POINT SIZE

  let pointSize =
    "text-[17px]";

  if (
    pointsLength > 900
  ) {
    pointSize =
      "text-[13px]";
  }

  else if (
    pointsLength > 700
  ) {
    pointSize =
      "text-[14px]";
  }

  else if (
    pointsLength > 500
  ) {
    pointSize =
      "text-[15px]";
  }

  return {
    titleSize,
    pointSize,
  };
};