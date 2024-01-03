// "use client"
import { Component } from "react";
import dynamic from "next/dynamic";

const DynamicCheckbox = dynamic(() => import("../../components/checkbox/page"), {
  loading: () => <p>Loading...</p>,
  ssr: false,
});

class ParentComponent extends Component<{}, { isChecked: boolean }> {
  state = {
    isChecked: false,
  };

  handleCheckboxChange = (checked: boolean) => {
    this.setState({ isChecked: checked });
  };

  render() {
    const { isChecked } = this.state;

    return (
      <div>
        <h1>Parent Component</h1>
        <DynamicCheckbox
          label="My Checkbox"
          size="medium"
          checked={isChecked}
          onChange={this.handleCheckboxChange}
        />
        <p>Checkbox is checked: {isChecked ? "Yes" : "No"}</p>
      </div>
    );
  }
}

export default ParentComponent;

