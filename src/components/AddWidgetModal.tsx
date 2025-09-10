"use client";

import React, { useState, useEffect } from "react";

interface WidgetOption {
  id: string;
  name: string;
  checked: boolean;
}

interface AddWidgetModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (widgetsToAdd: string[], widgetsToRemove: string[]) => void;
  categoryName: string;
  existingWidgets?: string[];
}

const AddWidgetModal: React.FC<AddWidgetModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  categoryName,
  existingWidgets = [],
}) => {
  const [activeTab, setActiveTab] = useState("CSPM");

  const [widgets, setWidgets] = useState<{ [key: string]: WidgetOption[] }>({});

  // Update widget states when existingWidgets changes
  useEffect(() => {
    const allAvailableWidgets = {
      CSPM: [
        { id: "cloud-accounts", name: "Cloud Accounts" },
        { id: "cloud-account-risk", name: "Cloud Account Risk Assessment" },
      ],
      CWPP: [
        { id: "top-5-namespaces", name: "Top 5 Namespace Specific Alerts" },
        { id: "workload-alerts", name: "Workload Alerts" },
      ],
      Image: [
        { id: "image-risk", name: "Image Risk Assessment" },
        { id: "image-security", name: "Image Security Issues" },
      ],
      Ticket: [
        { id: "ticket-1", name: "Ticket Widget 1" },
        { id: "ticket-2", name: "Ticket Widget 2" },
      ],
    };

    // Set checked state based on existing widgets
    const widgetsWithState: { [key: string]: WidgetOption[] } = {};
    Object.entries(allAvailableWidgets).forEach(([category, widgetList]) => {
      widgetsWithState[category] = widgetList.map((widget) => ({
        ...widget,
        checked: existingWidgets.includes(widget.name),
      }));
    });

    setWidgets(widgetsWithState);
  }, [existingWidgets]);

  const tabs = ["CSPM", "CWPP", "Image", "Ticket"];

  const handleCheckboxChange = (tabName: string, widgetId: string) => {
    setWidgets((prev) => ({
      ...prev,
      [tabName]: prev[tabName].map((widget) =>
        widget.id === widgetId
          ? { ...widget, checked: !widget.checked }
          : widget
      ),
    }));
  };

  const handleConfirm = () => {
    const widgetsToAdd: string[] = [];
    const widgetsToRemove: string[] = [];

    Object.values(widgets).forEach((tabWidgets) => {
      tabWidgets.forEach((widget) => {
        const isCurrentlyInCategory = existingWidgets.includes(widget.name);

        if (widget.checked && !isCurrentlyInCategory) {
          // Widget is checked but not in category - ADD
          widgetsToAdd.push(widget.name);
        } else if (!widget.checked && isCurrentlyInCategory) {
          // Widget is unchecked but was in category - REMOVE
          widgetsToRemove.push(widget.name);
        }
      });
    });

    onConfirm(widgetsToAdd, widgetsToRemove);
    onClose();
  };

  const handleCancel = () => {
    // Reset all checkboxes
    setWidgets((prev) => {
      const resetWidgets: { [key: string]: WidgetOption[] } = {};
      Object.keys(prev).forEach((tabName) => {
        resetWidgets[tabName] = prev[tabName].map((widget) => ({
          ...widget,
          checked: false,
        }));
      });
      return resetWidgets;
    });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* Background overlay */}
      <div
        className="absolute inset-0 bg-black bg-opacity-50"
        onClick={handleCancel}
      />

      {/* Right-side modal panel */}
      <div className="absolute right-0 top-0 h-full w-full max-w-xl bg-white shadow-2xl flex flex-col">
        {/* Header */}
        <div className="bg-indigo-700 text-white px-6 py-4 flex justify-between items-center">
          <h2 className="text-lg font-medium">Add Widget</h2>
          <button
            onClick={handleCancel}
            className="text-white hover:text-gray-200 transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-6">
            <p className="text-gray-600 text-sm mb-6">
              Personalise your dashboard by adding the following widget
            </p>

            {/* Tabs */}
            <div className="flex border-b border-gray-200 mb-8">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-3 font-medium text-sm transition-colors ${
                    activeTab === tab
                      ? "text-indigo-600 border-b-2 border-indigo-600 bg-gray-50"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Widget Checkboxes */}
            <div className="space-y-1">
              {widgets[activeTab]?.map((widget) => {
                const isExisting = existingWidgets.includes(widget.name);
                return (
                  <label
                    key={widget.id}
                    className="flex items-center justify-between p-3 rounded-md border border-transparent hover:border-gray-200 hover:bg-gray-50 cursor-pointer transition-all"
                  >
                    <div className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        checked={widget.checked}
                        onChange={() =>
                          handleCheckboxChange(activeTab, widget.id)
                        }
                        className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                      />
                      <span className="text-sm text-gray-700">
                        {widget.name}
                      </span>
                    </div>
                    {isExisting && (
                      <span className="text-xs text-indigo-600 font-medium">
                        Currently Added
                      </span>
                    )}
                  </label>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 p-6">
          <div className="flex justify-end space-x-3">
            <button
              onClick={handleCancel}
              className="px-6 py-2 text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleConfirm}
              className="px-6 py-2 bg-indigo-700 text-white rounded-md hover:bg-indigo-800 transition-colors"
            >
              Confirm
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddWidgetModal;
