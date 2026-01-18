import React from 'react';
import { Select } from 'antd';

const AntdSelect = (props) => {
  return (
    <Select
      options={props.options}
      allowClear={props.allowClear}
      autoClearSearchValue={props.autoClearSearchValue}
      autoFocus={props.autoFocus}
      defaultActiveFirstOption={props.defaultActiveFirstOption}
      defaultValue={props.defaultValue}
      disabled={props.disabled}
      dropdownRender={props.dropdownRender}
      dropdownStyle={props.dropdownStyle}
      filterOption={props.filterOption}
      filterSort={props.filterSort}
      getPopupContainer={props.getPopupContainer}
      labelInValue={props.labelInValue}
      listHeight={props.listHeight}
      loading={props.loading}
      maxTagCount={props.maxTagCount}
      maxTagPlaceholder={props.maxTagPlaceholder}
      maxTagTextLength={props.maxTagTextLength}
      menuItemSelectedIcon={props.menuItemSelectedIcon}
      mode={props.mode}
      notFoundContent={props.notFoundContent}
      open={props.open}
      optionFilterProp={props.optionFilterProp} // 'label' en caso de que se quiera filtrar por label
      optionLabelProp={props.optionLabelProp}
      placeholder={props.placeholder}
      placement={props.placement}
      showSearch={props.showSearch}
      size={props.size}
      suffixIcon={props.suffixIcon}
      removeIcon={props.removeIcon}
      tokenSeparators={props.tokenSeparators}
      value={props.value}
      virtual={props.virtual}
      onBlur={props.onBlur}
      onChange={props.onChange}
      onDeselect={props.onDeselect}
      onDropdownVisibleChange={props.onDropdownVisibleChange}
      onFocus={props.onFocus}
      onInputKeyDown={props.onInputKeyDown}
      onMouseEnter={props.onMouseEnter}
      onMouseLeave={props.onMouseLeave}
      onPopupScroll={props.onPopupScroll}
      onSearch={props.onSearch}
      onSelect={props.onSelect}
    >
      {props.children}
    </Select>
  );
};

export default AntdSelect;
