"use client";

import { useState, useCallback } from "react";
import { DashboardData, Widget, AddWidgetFormData } from "../types/dashboard";
import { initialDashboardData } from "../data/dashboardData";

export const useDashboard = () => {
  const [dashboardData, setDashboardData] =
    useState<DashboardData>(initialDashboardData);
  const [searchTerm, setSearchTerm] = useState("");

  const addWidget = useCallback(
    (categoryId: string, widgetData: AddWidgetFormData) => {
      setDashboardData((prev) => {
        const category = prev.categories.find((cat) => cat.id === categoryId);

        // Check if widget already exists in this category
        if (
          category &&
          category.widgets.some((widget) => widget.name === widgetData.name)
        ) {
          console.log(
            `Widget "${widgetData.name}" already exists in category "${categoryId}"`
          );
          return prev; // Return unchanged state if widget already exists
        }

        const newWidget: Widget = {
          id: `widget-${categoryId}-${widgetData.name
            .replace(/\s+/g, "-")
            .toLowerCase()}-${Date.now()}`,
          name: widgetData.name,
          text: widgetData.text,
          categoryId,
        };

        return {
          categories: prev.categories.map((category) =>
            category.id === categoryId
              ? { ...category, widgets: [...category.widgets, newWidget] }
              : category
          ),
        };
      });
    },
    []
  );

  const removeWidget = useCallback((widgetId: string) => {
    setDashboardData((prev) => ({
      categories: prev.categories.map((category) => ({
        ...category,
        widgets: category.widgets.filter((widget) => widget.id !== widgetId),
      })),
    }));
  }, []);

  const getAllWidgets = useCallback(() => {
    return dashboardData.categories.flatMap((category) => category.widgets);
  }, [dashboardData]);

  const getFilteredWidgets = useCallback(() => {
    const allWidgets = getAllWidgets();
    if (!searchTerm) return allWidgets;

    return allWidgets.filter(
      (widget) =>
        widget.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        widget.text.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [getAllWidgets, searchTerm]);

  const getCategoryById = useCallback(
    (categoryId: string) => {
      return dashboardData.categories.find(
        (category) => category.id === categoryId
      );
    },
    [dashboardData]
  );

  const isWidgetInCategory = useCallback(
    (categoryId: string, widgetName: string) => {
      const category = getCategoryById(categoryId);
      return category
        ? category.widgets.some((widget) => widget.name === widgetName)
        : false;
    },
    [getCategoryById]
  );

  const addMultipleWidgets = useCallback(
    (categoryId: string, widgetNames: string[]) => {
      let addedCount = 0;
      let skippedCount = 0;

      widgetNames.forEach((widgetName) => {
        if (!isWidgetInCategory(categoryId, widgetName)) {
          addWidget(categoryId, {
            name: widgetName,
            text: `Sample data for ${widgetName}`,
          });
          addedCount++;
        } else {
          skippedCount++;
        }
      });

      return { addedCount, skippedCount };
    },
    [addWidget, isWidgetInCategory]
  );

  const removeMultipleWidgets = useCallback(
    (categoryId: string, widgetNames: string[]) => {
      let removedCount = 0;

      setDashboardData((prev) => ({
        categories: prev.categories.map((category) =>
          category.id === categoryId
            ? {
                ...category,
                widgets: category.widgets.filter((widget) => {
                  if (widgetNames.includes(widget.name)) {
                    removedCount++;
                    return false;
                  }
                  return true;
                }),
              }
            : category
        ),
      }));

      return removedCount;
    },
    []
  );

  return {
    dashboardData,
    searchTerm,
    setSearchTerm,
    addWidget,
    removeWidget,
    getAllWidgets,
    getFilteredWidgets,
    getCategoryById,
    isWidgetInCategory,
    addMultipleWidgets,
    removeMultipleWidgets,
  };
};
