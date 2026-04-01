import colors from "@/src/styles/colors";
import { Dimensions } from "react-native";
import { LineChart } from "react-native-chart-kit";
const InsightLineChartSection = () => {
  return (
    <LineChart
      data={{
        labels: ["January", "February", "March", "April", "May", "June"],
        datasets: [
          {
            data: [
              Math.random() * 10,
              Math.random() * 10,
              Math.random() * 10,
              Math.random() * 10,
              Math.random() * 10,
              Math.random() * 10,
            ],
          },
        ],
      }}
      width={Dimensions.get("window").width - 40}
      height={220}
      yAxisLabel="$"
      chartConfig={{
        backgroundColor: "#transparent",
        backgroundGradientFrom: "#f2f2f209",
        backgroundGradientTo: "#f4f4f414",
        decimalPlaces: 2, // optional, defaults to 2dp
        color: (opacity = 1) => colors.primary,
        labelColor: (opacity = 1) => "#000",
        style: {
          borderRadius: 5,
        },
        propsForDots: {
          r: "6",
          strokeWidth: "2",
        },
      }}
      bezier
      style={{
        marginVertical: 8,
        borderRadius: 16,
      }}
    />
  );
};

export default InsightLineChartSection;
