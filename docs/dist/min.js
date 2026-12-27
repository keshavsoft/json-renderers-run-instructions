var e = {
	table: {
		headerOnly: {
			baseFromSpec: "tableHeaderOnly",
			instructions: ["buildColgroup", "buildHeader"],
			"instructions-type": [{
				type: "single",
				key: "buildColgroup"
			}, {
				type: "single",
				key: "buildHeader"
			}]
		},
		simple: {
			baseFromSpec: "tableSimple",
			instructions: [
				"buildColgroup",
				"buildHeader",
				"buildBody"
			],
			"instructions-type": [
				{
					type: "single",
					key: "buildColgroup"
				},
				{
					type: "single",
					key: "buildHeader"
				},
				{
					type: "single",
					key: "buildBody"
				}
			]
		},
		withFooter: {
			baseFromSpec: "tableWithFooter",
			instructions: [
				"buildColgroup",
				"buildHeader",
				"buildFooter",
				"buildBody"
			],
			"instructions-type": [
				{
					type: "single",
					key: "buildColgroup"
				},
				{
					type: "single",
					key: "buildHeader"
				},
				{
					type: "single",
					key: "buildFooter"
				},
				{
					type: "single",
					key: "buildBody"
				}
			]
		},
		bodyOnly: {
			baseFromSpec: "tableBodyOnly",
			instructions: ["buildBody"],
			"instructions-type": [{
				type: "single",
				key: "buildBody"
			}]
		},
		simpleSortable: {
			baseFromSpec: "tableSimple",
			instructions: [
				"buildColgroup",
				"buildHeaderClickable",
				"buildBody"
			],
			"instructions-type": [
				{
					type: "single",
					key: "buildColgroup"
				},
				{
					type: "single",
					key: "buildHeaderClickable"
				},
				{
					type: "single",
					key: "buildBody"
				}
			]
		},
		full: {
			baseFromSpec: "tableWithFooter",
			instructions: [
				"buildColgroup",
				"buildHeader",
				"buildBody",
				"buildFooter",
				"set-search",
				"search-show-label",
				"search-show-helper",
				"search-show-input",
				"set-serial",
				"serial-show-serial",
				"options-show-button",
				"options-show-edit-button"
			],
			"instructions-type": [
				{
					type: "single",
					key: "buildColgroup"
				},
				{
					type: "single",
					key: "buildHeader"
				},
				{
					type: "single",
					key: "buildBody"
				},
				{
					type: "single",
					key: "buildFooter"
				},
				{
					type: "single",
					key: "options-search"
				},
				{
					type: "single",
					key: "search-show-label"
				},
				{
					type: "single",
					key: "search-show-helper"
				},
				{
					type: "single",
					key: "search-show-input"
				},
				{
					type: "multi",
					key: "set-serial"
				},
				{
					type: "single",
					key: "serial-show-serial"
				},
				{
					type: "multi",
					key: "options-show-button"
				},
				{
					type: "multi",
					key: "options-show-edit-button"
				}
			]
		},
		simpleWithSearch: {
			baseFromSpec: "tableSimple",
			instructions: [
				"buildColgroup",
				"buildHeader",
				"buildBody"
			],
			"instructions-type": [
				{
					type: "single",
					key: "buildColgroup"
				},
				{
					type: "single",
					key: "buildHeader"
				},
				{
					type: "single",
					key: "buildBody"
				},
				{
					type: "single",
					key: "options-search"
				},
				{
					type: "single",
					key: "options-search-showLabel"
				}
			]
		},
		bodyOnlyNoBase: { "instructions-type": [{
			type: "single",
			key: "buildBody"
		}] }
	},
	select: {
		simple: {
			baseFromSpec: "selectBase",
			instructions: ["buildSelectWithOptions"],
			"instructions-type": [{
				type: "single",
				key: "buildSelectWithOptions"
			}]
		},
		optionsOnly: {
			baseFromSpec: "selectOptionsOnlyBase",
			instructions: ["buildSelectOptionsOnly"],
			"instructions-type": [{
				type: "single",
				key: "buildOptionsArray"
			}]
		}
	},
	dataList: { simple: {
		baseFromSpec: "dataListSimple",
		instructions: ["buildDataListWithOptions"],
		"instructions-type": [{
			type: "single",
			key: "buildDataListWithOptions"
		}]
	} },
	searchInput: { simple: {
		baseFromSpec: "searchInputBase",
		instructions: [],
		"instructions-type": []
	} },
	form: {
		simple: {
			baseFromSpec: "formSimple",
			instructions: ["buildFormField"],
			"instructions-type": [{
				type: "single",
				key: "buildFormField"
			}]
		},
		simpleWithForm: {
			baseFromSpec: "formSimpleWithForm",
			instructions: ["buildFormField"],
			"instructions-type": [{
				type: "single",
				key: "buildFormField"
			}]
		}
	},
	accordion: {
		simple: {
			baseFromSpec: "accordionSimple",
			instructions: ["buildAccordionItems"],
			"instructions-type": [{
				type: "single",
				key: "buildAccordionItems"
			}]
		},
		flush: {
			baseFromSpec: "accordionFlush",
			instructions: ["buildAccordionItems"],
			"instructions-type": [{
				type: "single",
				key: "buildAccordionItems"
			}]
		}
	},
	card: {
		simple: {
			baseFromSpec: "cardSimple",
			instructions: ["buildCardBody"],
			"instructions-type": [{
				type: "single",
				key: "buildCardBody"
			}]
		},
		withHeader: {
			baseFromSpec: "cardWithHeader",
			instructions: ["buildCardHeader", "buildCardBody"],
			"instructions-type": [{
				type: "single",
				key: "buildCardHeader"
			}, {
				type: "single",
				key: "buildCardBody"
			}]
		},
		withFooter: {
			baseFromSpec: "cardWithFooter",
			instructions: [
				"buildCardHeader",
				"buildCardBody",
				"buildCardFooter"
			],
			"instructions-type": [{
				type: "multi",
				key: "card-with-footer"
			}]
		},
		imageTop: {
			baseFromSpec: "cardImageTop",
			instructions: ["buildCardBody"],
			"instructions-type": [{
				type: "single",
				key: "buildCardBody"
			}]
		}
	},
	list: {
		simple: {
			baseFromSpec: "listSimple",
			instructions: ["buildListItems"],
			"instructions-type": [{
				type: "single",
				key: "buildListItems"
			}]
		},
		group: {
			baseFromSpec: "listGroup",
			instructions: ["buildListGroupItems"],
			"instructions-type": [{
				type: "single",
				key: "buildListGroupItems"
			}]
		},
		ordered: {
			baseFromSpec: "listOrdered",
			instructions: ["buildListGroupItems"],
			"instructions-type": [{
				type: "single",
				key: "buildListGroupItems"
			}]
		}
	},
	menu: {
		simple: {
			baseFromSpec: "menuSimple",
			instructions: ["buildMenuItems"],
			"instructions-type": [{
				type: "single",
				key: "buildMenuItems"
			}]
		},
		cards: {
			baseFromSpec: "menuCardsBase",
			instructions: ["buildMenuCards"],
			"instructions-type": [{
				type: "single",
				key: "buildMenuCards"
			}]
		},
		bs5: {
			baseFromSpec: "headerBase",
			instructions: ["buildHeaderNavItems"],
			"instructions-type": [{
				type: "single",
				key: "buildHeaderNavItems"
			}]
		},
		bs5Responsive: {
			baseFromSpec: "headerBaseResponsive",
			"instructions-type": [{
				type: "single",
				key: "buildHeaderNavItemsResponsive"
			}]
		}
	},
	htmlPage: { bs5: {
		baseFromSpec: "htmlBoilerplate",
		instructions: ["insertMenuById"],
		"instructions-type": [{
			type: "single",
			key: "insertMenuById"
		}]
	} }
}, 
// ../declarative-definitions/src/v13/meta.js
i = {
	name: "declarative-definitions",
	version: "1.12.1"
}, 
// ../declarative-definitions/src/v13/register.js
t = (e) => {
	typeof globalThis < "u" && (globalThis.ks ??= {}, globalThis.ks.declarative ??= {}, globalThis.ks.declarative.definitions = {
		meta: i,
		data: e
	});
}, 
// ../declarative-definitions/src/v13/index.js
o = e;
t(e);
var n = {
	buildHeader: {
		tagName: "th",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	tableSearchBar: {
		tagName: "div",
		attributes: { class: "row mb-3 align-items-center" },
		children: [
			{
				tagName: "div",
				attributes: { class: "col-md-4 d-flex align-items-center" },
				children: [{
					tagName: "h6",
					attributes: {
						class: "mb-0 fw-semibold text-secondary",
						id: "table-title"
					},
					textContent: "Items"
				}]
			},
			{
				tagName: "div",
				attributes: { class: "col-md-4 text-center d-flex align-items-center justify-content-center" },
				children: [{
					tagName: "span",
					attributes: {
						id: "search-feedback",
						class: "badge bg-white text-secondary border px-3 py-2 small fw-normal shadow-sm"
					},
					textContent: "Showing all records"
				}]
			},
			{
				tagName: "div",
				attributes: { class: "col-md-4" },
				children: [{
					tagName: "div",
					attributes: { class: "input-group" },
					children: [{
						tagName: "span",
						attributes: { class: "input-group-text bg-white" },
						children: [{
							tagName: "i",
							attributes: { class: "bi bi-search" },
							textContent: "🔍"
						}]
					}, {
						tagName: "input",
						attributes: {
							type: "text",
							id: "tableSearch",
							class: "form-control",
							placeholder: "Search table..."
						}
					}]
				}]
			}
		]
	},
	buildBodyTr: {
		tagName: "tr",
		attributes: { class: "align-middle" },
		children: []
	},
	buildColGroup: {
		tagName: "col",
		attributes: {}
	},
	tableHeaderClickable: {
		tagName: "th",
		attributes: {
			class: "py-3 px-3 fw-semibold text-uppercase small user-select-none",
			role: "button",
			tabindex: "0",
			style: "cursor: pointer;",
			"data-sort-order": "none",
			"data-role": "sortable-header"
		},
		children: [{
			tagName: "span",
			attributes: { class: "d-inline-flex align-items-center gap-2" },
			children: [{ tagName: "span" }, {
				tagName: "span",
				textContent: "⇅",
				attributes: {
					class: "small opacity-75",
					"data-role": "sort-indicator"
				}
			}]
		}]
	},
	buildFooter: {
		tagName: "td",
		children: [{
			tagName: "input",
			attributes: {
				type: "text",
				class: "form-control"
			}
		}]
	},
	buildBodyCell: {
		tagName: "td",
		attributes: { class: "py-3 px-3 text-secondary" }
	},
	button: {
		tagName: "button",
		attributes: { class: "btn btn-primary btn-sm" }
	},
	buttonCell: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			attributes: { class: "btn btn-primary btn-sm" }
		}]
	},
	optionsButtonCell: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			textContent: "show",
			attributes: { class: "btn btn-primary btn-sm ks-btn-show" }
		}]
	},
	buildOption: {
		tagName: "option",
		attributes: {}
	},
	buildSelect: {
		tagName: "select",
		attributes: { class: "form-select shadow-sm mb-3" },
		children: []
	},
	buildDataList: {
		tagName: "datalist",
		attributes: {},
		children: []
	},
	buildFormField: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold text-capitalize" }
		}, {
			tagName: "input",
			attributes: {
				type: "text",
				class: "form-control"
			}
		}]
	},
	emptyCell: {
		tagName: "td",
		children: []
	},
	headerSerialCell: {
		tagName: "th",
		textContent: "#",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	colGroupForSerial: {
		tagName: "col",
		attributes: { width: "50px" }
	},
	colGroupForOption: {
		tagName: "col",
		attributes: { width: "100px" }
	},
	headerForOption: {
		tagName: "th",
		textContent: "options",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	tdWithButtonSaveWarning: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			textContent: "save",
			attributes: { class: "btn btn-warning btn-sm ks-btn-save" }
		}]
	},
	tableSearch: {
		tagName: "div",
		attributes: { class: "row mb-3 justify-content-end" },
		children: [{
			tagName: "div",
			attributes: { class: "col-md-4" },
			children: [{
				tagName: "div",
				attributes: { class: "input-group" },
				children: [{
					tagName: "span",
					attributes: { class: "input-group-text bg-white" },
					children: [{
						tagName: "i",
						attributes: { class: "bi bi-search" },
						textContent: "🔍"
					}]
				}, {
					tagName: "input",
					attributes: {
						type: "text",
						id: "tableSearch",
						class: "form-control",
						placeholder: "Search table..."
					}
				}]
			}]
		}]
	},
	tableWithSearch: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-withSearch-id"
		},
		children: [{
			tagName: "div",
			attributes: {
				class: "row mb-3 align-items-center",
				"data-role": "search-toolbar"
			},
			children: [
				{
					tagName: "div",
					attributes: {
						class: "col-md-4 d-flex align-items-center",
						"data-role": "search-label-slot"
					},
					children: []
				},
				{
					tagName: "div",
					attributes: {
						class: "col-md-4 text-center d-flex align-items-center justify-content-center",
						"data-role": "search-helper-slot"
					},
					children: []
				},
				{
					tagName: "div",
					attributes: {
						class: "col-md-4",
						"data-role": "search-input-slot"
					},
					children: []
				}
			]
		}, {
			tagName: "div",
			attributes: { id: "table-content-container" },
			children: [{
				tagName: "table",
				attributes: {
					class: "table table-hover table-striped align-middle border mb-0",
					id: "table-withSearch-table-id"
				},
				children: [
					{
						tagName: "colgroup",
						attributes: {
							"data-role": "table-colgroup",
							id: "table-simple-colgroup-id"
						},
						children: []
					},
					{
						tagName: "thead",
						attributes: {
							class: "table-dark",
							"data-role": "table-header",
							id: "table-simple-header-id"
						},
						children: [{
							tagName: "tr",
							attributes: {
								"data-role": "table-header-row",
								id: "table-simple-header-row-id"
							},
							children: []
						}]
					},
					{
						tagName: "tbody",
						attributes: {
							"data-role": "table-body",
							id: "table-simple-body-id"
						},
						children: []
					}
				]
			}]
		}]
	},
	tableSimple: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-parent-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-tag-id"
			},
			children: [
				{
					tagName: "colgroup",
					attributes: {
						"data-role": "table-colgroup",
						id: "table-colgroup-id"
					},
					children: []
				},
				{
					tagName: "thead",
					attributes: {
						class: "table-dark",
						"data-role": "table-header",
						id: "table-header-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-header-row",
							id: "table-header-row-id"
						},
						children: []
					}]
				},
				{
					tagName: "tbody",
					attributes: {
						"data-role": "table-body",
						id: "table-body-id"
					},
					children: []
				}
			]
		}]
	},
	tableWithFooter: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-parent-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-tag-id"
			},
			children: [
				{
					tagName: "colgroup",
					attributes: {
						"data-role": "table-colgroup",
						id: "table-colgroup-id"
					},
					children: []
				},
				{
					tagName: "thead",
					attributes: {
						class: "table-dark",
						"data-role": "table-header",
						id: "table-header-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-header-row",
							id: "table-header-row-id"
						},
						children: []
					}]
				},
				{
					tagName: "tbody",
					attributes: {
						"data-role": "table-body",
						id: "table-body-id"
					},
					children: []
				},
				{
					tagName: "tfoot",
					attributes: {
						"data-role": "table-footer",
						id: "table-footer-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-footer-row",
							id: "table-footer-row-id"
						},
						children: []
					}]
				}
			]
		}]
	},
	tableBodyOnly: {
		tagName: "table",
		attributes: {
			class: "table table-hover table-striped align-middle border mb-0",
			id: "table-tag-id"
		},
		children: [{
			tagName: "tbody",
			attributes: {
				"data-role": "table-body",
				id: "table-body-id"
			},
			children: []
		}]
	},
	tableBodyOnly1: {
		tagName: "tbody",
		attributes: {
			"data-role": "table-body",
			id: "table-body-only-id"
		},
		children: []
	},
	tableFooterOnly: {
		tagName: "tfoot",
		attributes: {
			"data-role": "table-footer",
			id: "table-footer-only-id"
		},
		children: [{
			tagName: "tr",
			attributes: {
				"data-role": "table-footer-row",
				id: "table-footer-only-footer-row-id"
			},
			children: []
		}]
	},
	tableHeaderOnly: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-parent-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-tag-id"
			},
			children: [{
				tagName: "colgroup",
				attributes: {
					"data-role": "table-colgroup",
					id: "table-colgroup-id"
				},
				children: []
			}, {
				tagName: "thead",
				attributes: {
					class: "table-dark",
					"data-role": "table-header",
					id: "table-header-id"
				},
				children: [{
					tagName: "tr",
					attributes: {
						"data-role": "table-header-row",
						id: "table-header-row-id"
					},
					children: []
				}]
			}]
		}]
	},
	tableHeaderOnly1: {
		tagName: "table",
		attributes: {
			class: "table table-hover table-striped align-middle border mb-0",
			id: "table-header-only-id"
		},
		children: [
			{
				tagName: "colgroup",
				attributes: {
					"data-role": "table-colgroup",
					id: "table-header-only-colgroup-id"
				},
				children: []
			},
			{
				tagName: "thead",
				attributes: {
					class: "table-dark",
					"data-role": "table-header",
					id: "table-header-only-header-id"
				},
				children: [{
					tagName: "tr",
					attributes: {
						"data-role": "table-header-row",
						id: "table-header-only-header-row-id"
					},
					children: []
				}]
			},
			{
				tagName: "tbody",
				attributes: {
					"data-role": "table-body",
					id: "table-header-only-body-id"
				},
				children: []
			}
		]
	},
	tableHeaderAndFooter: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-simple-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-simple-table-id"
			},
			children: [
				{
					tagName: "colgroup",
					attributes: {
						"data-role": "table-colgroup",
						id: "table-simple-colgroup-id"
					},
					children: []
				},
				{
					tagName: "thead",
					attributes: {
						class: "table-dark",
						"data-role": "table-header",
						id: "table-simple-header-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-header-row",
							id: "table-simple-header-row-id"
						},
						children: []
					}]
				},
				{
					tagName: "tbody",
					attributes: {
						"data-role": "table-body",
						id: "table-simple-body-id"
					},
					children: []
				},
				{
					tagName: "tfoot",
					attributes: {
						"data-role": "table-footer",
						id: "table-simple-footer-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-footer-row",
							id: "table-simple-footer-row-id"
						},
						children: []
					}]
				}
			]
		}]
	},
	selectBase: {
		tagName: "div",
		attributes: {
			"data-role": "select-container",
			id: "select-base-id"
		},
		children: []
	},
	dataListBase: {
		tagName: "div",
		attributes: {
			"data-role": "datalist-container",
			id: "data-list-base-id"
		},
		children: []
	},
	dataListSimple: {
		tagName: "div",
		attributes: {
			"data-role": "datalist-container",
			id: "data-list-simple-id"
		},
		children: []
	},
	selectOptionsOnlyBase: [],
	searchInputBase: {
		tagName: "div",
		attributes: {
			class: "d-flex align-items-center gap-2",
			id: "search-input-base-id"
		},
		children: [{
			tagName: "label",
			attributes: {
				class: "form-label mb-0 text-nowrap fw-semibold",
				id: "search-input-label-id"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "search",
				class: "form-control",
				id: "search-input-field-id"
			}
		}]
	},
	formBase: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border-0",
			id: "form-base-id"
		},
		children: [
			{
				tagName: "div",
				attributes: {
					class: "card-header bg-white py-3 border-bottom d-flex justify-content-between align-items-center",
					id: "form-base-header-id"
				},
				children: [{
					tagName: "h2",
					textContent: "Data Entry Form",
					attributes: {
						class: "h5 fw-bold mb-0 text-dark",
						id: "form-base-title-id"
					}
				}]
			},
			{
				tagName: "div",
				attributes: {
					class: "card-body p-4",
					id: "form-base-body-id"
				},
				children: [{
					tagName: "form",
					attributes: {
						id: "form-base-form-id",
						"data-role": "form-body"
					},
					children: []
				}]
			},
			{
				tagName: "div",
				attributes: {
					class: "card-footer bg-light px-4 py-3 d-flex justify-content-end gap-2",
					id: "form-base-footer-id"
				},
				children: [{
					tagName: "button",
					textContent: "Reset",
					attributes: {
						type: "reset",
						class: "btn btn-outline-secondary",
						id: "form-base-reset-button-id"
					}
				}, {
					tagName: "button",
					textContent: "Submit",
					attributes: {
						type: "submit",
						class: "btn btn-primary",
						id: "form-base-submit-button-id"
					}
				}]
			}
		]
	},
	formSimple: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border-0",
			id: "form-simple-id"
		},
		children: [
			{
				tagName: "div",
				attributes: {
					class: "card-header bg-white py-3 border-bottom d-flex justify-content-between align-items-center",
					id: "form-simple-header-id"
				},
				children: [{
					tagName: "h2",
					textContent: "Data Entry Form",
					attributes: {
						class: "h5 fw-bold mb-0 text-dark",
						id: "form-simple-title-id"
					}
				}]
			},
			{
				tagName: "div",
				attributes: {
					class: "card-body p-4",
					id: "form-simple-body-id"
				},
				children: [{
					tagName: "form",
					attributes: {
						id: "form-simple-form-id",
						"data-role": "form-body"
					},
					children: []
				}]
			},
			{
				tagName: "div",
				attributes: {
					class: "card-footer bg-light px-4 py-3 d-flex justify-content-end gap-2",
					id: "form-simple-footer-id"
				},
				children: [{
					tagName: "button",
					textContent: "Reset",
					attributes: {
						type: "reset",
						class: "btn btn-outline-secondary",
						id: "form-simple-reset-button-id"
					}
				}, {
					tagName: "button",
					textContent: "Submit",
					attributes: {
						type: "submit",
						class: "btn btn-primary",
						id: "form-simple-submit-button-id"
					}
				}]
			}
		]
	},
	formSimpleWithForm: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border-0",
			id: "form-simple-with-form-id"
		},
		children: [{
			tagName: "div",
			attributes: {
				class: "card-header bg-white py-3 border-bottom d-flex justify-content-between align-items-center",
				id: "form-simple-with-form-header-id"
			},
			children: [{
				tagName: "h2",
				textContent: "Data Entry Form",
				attributes: {
					class: "h5 fw-bold mb-0 text-dark",
					id: "form-simple-with-form-title-id"
				}
			}]
		}, {
			tagName: "form",
			attributes: { id: "form-simple-with-form-form-id" },
			children: [{
				tagName: "div",
				attributes: {
					class: "card-body p-4",
					id: "form-simple-with-form-body-id",
					"data-role": "form-body"
				},
				children: []
			}, {
				tagName: "div",
				attributes: {
					class: "card-footer bg-light px-4 py-3 d-flex justify-content-end gap-2",
					id: "form-simple-with-form-footer-id"
				},
				children: [{
					tagName: "button",
					textContent: "Reset",
					attributes: {
						type: "reset",
						class: "btn btn-outline-secondary",
						id: "form-simple-with-form-reset-button-id"
					}
				}, {
					tagName: "button",
					textContent: "Submit",
					attributes: {
						type: "submit",
						class: "btn btn-primary",
						id: "form-simple-with-form-submit-button-id"
					}
				}]
			}]
		}]
	},
	searchToolbar: {
		tagName: "div",
		attributes: {
			class: "row mb-3 align-items-center",
			"data-role": "search-toolbar"
		},
		children: [
			{
				tagName: "div",
				attributes: {
					class: "col-md-4 d-flex align-items-center",
					"data-role": "search-label-slot"
				},
				children: []
			},
			{
				tagName: "div",
				attributes: {
					class: "col-md-4 text-center d-flex align-items-center justify-content-center",
					"data-role": "search-helper-slot"
				},
				children: []
			},
			{
				tagName: "div",
				attributes: {
					class: "col-md-4",
					"data-role": "search-input-slot"
				},
				children: []
			}
		]
	},
	searchLabel: {
		tagName: "h6",
		textContent: "Items",
		attributes: {
			class: "mb-0 fw-semibold text-secondary",
			id: "table-title"
		}
	},
	searchHelper: {
		tagName: "span",
		textContent: "Showing all records",
		attributes: {
			id: "search-feedback",
			class: "badge bg-white text-secondary border px-3 py-2 small fw-normal shadow-sm"
		}
	},
	searchInput: {
		tagName: "div",
		attributes: { class: "input-group" },
		children: [{
			tagName: "span",
			attributes: { class: "input-group-text bg-white" },
			children: [{
				tagName: "i",
				attributes: { class: "bi bi-search" },
				textContent: "🔍"
			}]
		}, {
			tagName: "input",
			attributes: {
				type: "text",
				id: "tableSearch",
				class: "form-control",
				placeholder: "Search table..."
			}
		}]
	},
	optionsEditButtonCell: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			textContent: "edit",
			attributes: { class: "btn btn-secondary btn-sm ks-btn-edit" }
		}]
	},
	optionsDeleteButtonCell: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			textContent: "delete",
			attributes: { class: "btn btn-danger btn-sm ks-btn-delete" }
		}]
	},
	headerForEditOption: {
		tagName: "th",
		textContent: "edit",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	headerForDeleteOption: {
		tagName: "th",
		textContent: "delete",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	colGroupForEditOption: {
		tagName: "col",
		attributes: { width: "80px" }
	},
	colGroupForDeleteOption: {
		tagName: "col",
		attributes: { width: "90px" }
	},
	tableWithFooterParent: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-with-footer-parent-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-with-footer-id"
			},
			children: [
				{
					tagName: "colgroup",
					attributes: {
						"data-role": "table-colgroup",
						id: "table-with-footer-colgroup-id"
					},
					children: []
				},
				{
					tagName: "thead",
					attributes: {
						class: "table-dark",
						"data-role": "table-header",
						id: "table-with-footer-header-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-header-row",
							id: "table-with-footer-header-row-id"
						},
						children: []
					}]
				},
				{
					tagName: "tbody",
					attributes: {
						"data-role": "table-body",
						id: "table-with-footer-body-id"
					},
					children: []
				},
				{
					tagName: "tfoot",
					attributes: {
						"data-role": "table-footer",
						id: "table-with-footer-footer-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-footer-row",
							id: "table-with-footer-footer-row-id"
						},
						children: []
					}]
				}
			]
		}]
	},
	tableWithSearchAndFooter: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-with-search-footer-parent-id"
		},
		children: [{
			tagName: "div",
			attributes: {
				class: "row mb-3 align-items-center",
				"data-role": "search-toolbar"
			},
			children: [
				{
					tagName: "div",
					attributes: {
						class: "col-md-4 d-flex align-items-center",
						"data-role": "search-label-slot"
					},
					children: []
				},
				{
					tagName: "div",
					attributes: {
						class: "col-md-4 text-center d-flex align-items-center justify-content-center",
						"data-role": "search-helper-slot"
					},
					children: []
				},
				{
					tagName: "div",
					attributes: {
						class: "col-md-4",
						"data-role": "search-input-slot"
					},
					children: []
				}
			]
		}, {
			tagName: "div",
			attributes: { id: "table-content-container" },
			children: [{
				tagName: "table",
				attributes: {
					class: "table table-hover table-striped align-middle border mb-0",
					id: "table-with-footer-id"
				},
				children: [
					{
						tagName: "colgroup",
						attributes: {
							"data-role": "table-colgroup",
							id: "table-with-footer-colgroup-id"
						},
						children: []
					},
					{
						tagName: "thead",
						attributes: {
							class: "table-dark",
							"data-role": "table-header",
							id: "table-with-footer-header-id"
						},
						children: [{
							tagName: "tr",
							attributes: {
								"data-role": "table-header-row",
								id: "table-with-footer-header-row-id"
							},
							children: []
						}]
					},
					{
						tagName: "tbody",
						attributes: {
							"data-role": "table-body",
							id: "table-with-footer-body-id"
						},
						children: []
					},
					{
						tagName: "tfoot",
						attributes: {
							"data-role": "table-footer",
							id: "table-with-footer-footer-id"
						},
						children: [{
							tagName: "tr",
							attributes: {
								"data-role": "table-footer-row",
								id: "table-with-footer-footer-row-id"
							},
							children: []
						}]
					}
				]
			}]
		}]
	},
	accordionSimple: {
		tagName: "div",
		attributes: {
			class: "accordion shadow-sm rounded-3 border",
			id: "accordion-parent-id",
			"data-role": "accordion-parent"
		},
		children: []
	},
	accordionFlush: {
		tagName: "div",
		attributes: {
			class: "accordion accordion-flush shadow-sm rounded-3 border",
			id: "accordion-parent-id",
			"data-role": "accordion-parent"
		},
		children: []
	},
	buildAccordionItem: {
		tagName: "div",
		attributes: {
			class: "accordion-item",
			"data-role": "accordion-item"
		},
		children: [{
			tagName: "h2",
			attributes: { class: "accordion-header" },
			children: [{
				tagName: "button",
				attributes: {
					class: "accordion-button collapsed",
					type: "button",
					"data-bs-toggle": "collapse",
					"aria-expanded": "false"
				}
			}]
		}, {
			tagName: "div",
			attributes: {
				class: "accordion-collapse collapse",
				"data-bs-parent": "#accordion-parent-id",
				"data-role": "accordion-collapse"
			},
			children: [{
				tagName: "div",
				attributes: { class: "accordion-body text-secondary" }
			}]
		}]
	},
	cardSimple: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border rounded-3",
			id: "card-parent-id",
			"data-role": "card-parent"
		},
		children: [{
			tagName: "div",
			attributes: {
				class: "card-body p-4",
				"data-role": "card-body"
			},
			children: []
		}]
	},
	cardWithHeader: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border rounded-3",
			id: "card-parent-id",
			"data-role": "card-parent"
		},
		children: [{
			tagName: "div",
			attributes: {
				class: "card-header bg-white py-3 fw-bold border-bottom",
				"data-role": "card-header"
			},
			children: []
		}, {
			tagName: "div",
			attributes: {
				class: "card-body p-4",
				"data-role": "card-body"
			},
			children: []
		}]
	},
	cardWithFooter: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border rounded-3",
			id: "card-parent-id",
			"data-role": "card-parent"
		},
		children: [
			{
				tagName: "div",
				attributes: {
					class: "card-header bg-white py-3 fw-bold border-bottom",
					"data-role": "card-header"
				},
				children: []
			},
			{
				tagName: "div",
				attributes: {
					class: "card-body p-4",
					"data-role": "card-body"
				},
				children: []
			},
			{
				tagName: "div",
				attributes: {
					class: "card-footer bg-light py-3 border-top",
					"data-role": "card-footer"
				},
				children: []
			}
		]
	},
	cardImageTop: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border rounded-3 overflow-hidden",
			id: "card-parent-id",
			"data-role": "card-parent"
		},
		children: [{
			tagName: "img",
			attributes: {
				class: "card-img-top",
				"data-role": "card-img"
			}
		}, {
			tagName: "div",
			attributes: {
				class: "card-body p-4",
				"data-role": "card-body"
			},
			children: []
		}]
	},
	buildCardBodyTemplate: {
		tagName: "div",
		attributes: { class: "card-content" },
		children: [{
			tagName: "h5",
			attributes: { class: "card-title fw-bold text-dark mb-2" }
		}, {
			tagName: "p",
			attributes: { class: "card-text text-secondary mb-3" }
		}]
	},
	buildCardHeaderTemplate: {
		tagName: "span",
		attributes: { class: "card-header-title text-dark" }
	},
	buildCardFooterTemplate: {
		tagName: "small",
		attributes: { class: "text-muted" }
	},
	listSimple: {
		tagName: "ul",
		attributes: {
			class: "list-unstyled mb-0",
			id: "list-parent-id",
			"data-role": "list-parent"
		},
		children: []
	},
	listGroup: {
		tagName: "ul",
		attributes: {
			class: "list-group shadow-sm",
			id: "list-group-parent-id",
			"data-role": "list-group-parent"
		},
		children: []
	},
	listOrdered: {
		tagName: "ol",
		attributes: {
			class: "list-group list-group-numbered shadow-sm",
			id: "list-ordered-parent-id",
			"data-role": "list-group-parent"
		},
		children: []
	},
	menuSimple: {
		tagName: "ul",
		attributes: {
			class: "nav nav-pills flex-column bg-white p-3 rounded-3 shadow-sm border",
			id: "menu-parent-id",
			"data-role": "menu-parent"
		},
		children: []
	},
	menuCardsBase: {
		tagName: "div",
		attributes: {
			class: "row g-4",
			id: "menu-cards-parent-id",
			"data-role": "menu-cards-parent"
		},
		children: []
	},
	buildListItemTemplate: {
		tagName: "li",
		attributes: {
			class: "py-2 px-3 border-bottom d-flex align-items-center text-secondary",
			"data-role": "list-item"
		}
	},
	buildListGroupItemTemplate: {
		tagName: "li",
		attributes: {
			class: "list-group-item d-flex justify-content-between align-items-center py-3",
			"data-role": "list-group-item"
		},
		children: [{ tagName: "span" }, {
			tagName: "span",
			attributes: { class: "badge bg-primary rounded-pill px-3 py-2" }
		}]
	},
	buildMenuItemTemplate: {
		tagName: "li",
		attributes: {
			class: "nav-item mb-1",
			"data-role": "menu-item"
		},
		children: [{
			tagName: "a",
			attributes: { class: "nav-link text-dark fw-medium" }
		}]
	},
	buildMenuCardItemTemplate: {
		tagName: "div",
		attributes: {
			class: "col-md-4 col-sm-6",
			"data-role": "menu-card-col"
		},
		children: [{
			tagName: "div",
			attributes: { class: "card h-100 shadow-sm border rounded-3" },
			children: [{
				tagName: "div",
				attributes: { class: "card-body p-4 d-flex flex-column" },
				children: [
					{
						tagName: "h5",
						attributes: { class: "card-title fw-bold text-primary mb-2" }
					},
					{
						tagName: "p",
						attributes: { class: "card-text text-muted small flex-grow-1" }
					},
					{
						tagName: "a",
						attributes: { class: "btn btn-outline-primary btn-sm mt-3" }
					}
				]
			}]
		}]
	},
	buildFormFieldNative_hidden: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_text: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_search: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_tel: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_url: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_email: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_password: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_date: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_month: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_week: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_time: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_datetime_local: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_number: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_range: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_color: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_checkbox: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_radio: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_file: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_submit: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_image: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_reset: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	buildFormFieldNative_button: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			attributes: { class: "form-label fw-semibold" }
		}, {
			tagName: "input",
			attributes: { class: "form-control" }
		}]
	},
	bootstrapHeader: {
		tagName: "header",
		children: [{
			tagName: "div",
			attributes: { class: "px-3 py-2 text-bg-dark border-bottom" },
			children: [{
				tagName: "div",
				attributes: { class: "container" },
				children: [{
					tagName: "div",
					attributes: { class: "d-flex flex-wrap align-items-center justify-content-center justify-content-lg-start" },
					children: [{
						tagName: "a",
						attributes: {
							href: "/",
							class: "d-flex align-items-center my-2 my-lg-0 me-lg-auto text-white text-decoration-none",
							"aria-label": "Bootstrap home"
						},
						children: [{
							tagName: "i",
							attributes: {
								class: "bi bi-bootstrap-fill fs-2",
								"aria-hidden": "true"
							}
						}]
					}, {
						tagName: "ul",
						attributes: { class: "nav col-12 col-lg-auto my-2 justify-content-center my-md-0 text-small" },
						children: [{
							tagName: "li",
							children: [{
								tagName: "a",
								attributes: {
									href: "#",
									class: "nav-link text-secondary text-center"
								},
								children: [{
									tagName: "i",
									attributes: {
										class: "bi bi-house fs-4 d-block mx-auto mb-1",
										"aria-hidden": "true"
									}
								}, "Home"]
							}]
						}, {
							tagName: "li",
							children: [{
								tagName: "a",
								attributes: {
									href: "#",
									class: "nav-link text-white text-center",
									id: "renderId",
									role: "button"
								},
								children: [{
									tagName: "i",
									attributes: {
										class: "bi bi-table fs-4 d-block mx-auto mb-1",
										"aria-hidden": "true"
									}
								}, "Render"]
							}]
						}]
					}]
				}]
			}]
		}]
	},
	headerBase: {
		tagName: "header",
		children: [{
			tagName: "div",
			attributes: { class: "px-3 py-2 text-bg-dark border-bottom" },
			children: [{
				tagName: "div",
				attributes: { class: "container" },
				children: [{
					tagName: "div",
					attributes: { class: "d-flex flex-wrap align-items-center justify-content-center justify-content-lg-start" },
					children: [{
						tagName: "a",
						attributes: {
							href: "/",
							class: "d-flex align-items-center my-2 my-lg-0 me-lg-auto text-white text-decoration-none",
							"aria-label": "Bootstrap home"
						},
						children: [{
							tagName: "i",
							attributes: {
								class: "bi bi-bootstrap-fill fs-2",
								"aria-hidden": "true"
							}
						}]
					}, {
						tagName: "ul",
						attributes: {
							class: "nav col-12 col-lg-auto my-2 justify-content-center my-md-0 text-small",
							"data-role": "header-nav-list"
						},
						children: []
					}]
				}]
			}]
		}]
	},
	headerBaseResponsive: {
		tagName: "header",
		children: [{
			tagName: "nav",
			attributes: { class: "navbar navbar-expand-lg navbar-dark bg-dark border-bottom px-3 py-2" },
			children: [{
				tagName: "div",
				attributes: { class: "container" },
				children: [
					{
						tagName: "a",
						attributes: {
							href: "/",
							class: "navbar-brand d-flex align-items-center text-white text-decoration-none",
							"aria-label": "Bootstrap home"
						},
						children: [{
							tagName: "i",
							attributes: {
								class: "bi bi-bootstrap-fill fs-2",
								"aria-hidden": "true"
							}
						}]
					},
					{
						tagName: "button",
						attributes: {
							class: "navbar-toggler",
							type: "button",
							"data-bs-toggle": "collapse",
							"data-bs-target": "#headerNavbarNav",
							"aria-controls": "headerNavbarNav",
							"aria-expanded": "false",
							"aria-label": "Toggle navigation"
						},
						children: [{
							tagName: "span",
							attributes: { class: "navbar-toggler-icon" }
						}]
					},
					{
						tagName: "div",
						attributes: {
							class: "collapse navbar-collapse justify-content-lg-end",
							id: "headerNavbarNav"
						},
						children: [{
							tagName: "ul",
							attributes: {
								class: "navbar-nav ms-lg-auto my-2 my-lg-0 text-small",
								"data-role": "header-nav-list"
							},
							children: []
						}]
					}
				]
			}]
		}]
	},
	htmlBoilerplate: {
		tagName: "html",
		attributes: { lang: "en" },
		children: [{
			tagName: "head",
			children: [
				{
					tagName: "meta",
					attributes: { charset: "utf-8" }
				},
				{
					tagName: "meta",
					attributes: {
						name: "viewport",
						content: "width=device-width, initial-scale=1"
					}
				},
				{
					tagName: "title",
					textContent: "KeshavSoft App"
				},
				{
					tagName: "link",
					attributes: {
						href: "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css",
						rel: "stylesheet"
					}
				},
				{
					tagName: "link",
					attributes: {
						href: "https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css",
						rel: "stylesheet"
					}
				}
			]
		}, {
			tagName: "body",
			classList: ["bg-light", "p-4"],
			children: [
				{
					tagName: "header",
					attributes: { id: "menu-slot" },
					children: []
				},
				{
					tagName: "main",
					attributes: {
						id: "app",
						class: "container py-4"
					}
				},
				{
					tagName: "script",
					attributes: { src: "https://cdn.jsdelivr.net/npm/@popperjs/core@2.11.8/dist/umd/popper.min.js" }
				},
				{
					tagName: "script",
					attributes: { src: "https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.min.js" }
				}
			]
		}]
	}
}, 
// node_modules/declarative-spec-base/src/v5/meta.js
a = {
	name: "declarative-spec-base",
	version: "1.5.1"
}, 
// node_modules/declarative-spec-base/src/v5/register.js
r = (e) => {
	typeof globalThis < "u" && (globalThis.ks ??= {}, globalThis.ks.declarative ??= {}, globalThis.ks.declarative.spec ??= {}, globalThis.ks.declarative.spec.base = {
		meta: a,
		data: e
	});
}, 
// node_modules/declarative-spec-base/src/v5/index.js
s = n;
r(n);
// node_modules/declarative-instructions-single/src/v8/index.js
var c = {
	"options-search": {
		narration: "Insert the search toolbar frame before the table when a search feature is enabled.",
		destinationPath: {
			fileName: "base",
			filePath: ["children"],
			action: "unshift",
			jsonPath: "$.base.children"
		},
		sourcePath: null,
		templateKey: "searchToolbar",
		func: null,
		skipIf: "$..*[?@.attributes['data-role'] == 'search-toolbar']"
	},
	"options-search-showLabel": {
		narration: "Insert the search label into its configured slot.",
		destinationPath: {
			fileName: "base",
			filePath: ["children"],
			action: "push",
			jsonPath: "$.base..*[?@.attributes['data-role'] == 'search-label-slot'].children"
		},
		sourcePath: null,
		templateKey: "searchLabel",
		func: null,
		skipIf: "$..*[?@.attributes.id == 'table-title']"
	},
	"options-search-showHelper": {
		narration: "Insert the search helper text into its configured slot.",
		destinationPath: {
			action: "push",
			jsonPath: "$.base..*[?@.attributes['data-role'] == 'search-helper-slot'].children"
		},
		sourcePath: null,
		templateKey: "searchHelper",
		func: null,
		skipIf: "$..*[?@.attributes.id == 'search-feedback']"
	},
	"options-search-showInput": {
		narration: "Insert the search input into its configured slot.",
		destinationPath: {
			action: "push",
			jsonPath: "$.base..*[?@.attributes['data-role'] == 'search-input-slot'].children"
		},
		sourcePath: null,
		templateKey: "searchInput",
		func: null,
		skipIf: "$..*[?@.attributes.id == 'tableSearch']"
	},
	buildHeaderClickable: {
		type: "single",
		narration: "Build table header",
		destinationPath: { jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-header-row'].children" },
		sourcePath: "$.data.columns",
		templateKey: "tableHeaderClickable",
		func: "fromCollection"
	},
	buildColgroup: {
		narration: "Build column widths",
		destinationPath: { jsonPath: "$..*[?@.attributes['data-role'] == 'table-colgroup'].children" },
		sourcePath: "$.data.columns",
		templateKey: "buildColGroup",
		func: "fromCollection"
	},
	buildHeader: {
		type: "single",
		narration: "Build table header",
		destinationPath: { jsonPath: "$..*[?@.attributes['data-role'] == 'table-header-row'].children" },
		sourcePath: "$.data.columns",
		templateKey: "buildHeader",
		func: "fromCollection"
	},
	buildFooter: {
		type: "single",
		narration: "Build table footer",
		destinationPath: { jsonPath: "$..*[?@.attributes['data-role'] == 'table-footer-row'].children" },
		sourcePath: "$.data.columns",
		templateKey: "buildFooter",
		func: "fromCollection"
	},
	buildBody: {
		type: "rowOnColumn",
		narration: "Build table body",
		sourcePath: {
			rows: "$.data.data",
			columns: "$.data.columns"
		},
		destinationPath: { jsonPath: "$..*[?@.attributes['data-role'] == 'table-body'].children" },
		templateKey: {
			rowKey: "buildBodyTr",
			columnKey: "buildBodyCell"
		},
		func: "rowOnColumn"
	},
	buildFormField: {
		type: "single",
		narration: "Build form fields from columns",
		destinationPath: { jsonPath: "$.base..*[?@.attributes['data-role'] == 'form-body'].children" },
		sourcePath: "$.data.columns",
		templateKey: "buildFormField",
		func: "fromCollection"
	},
	buildSelectWithOptions: {
		type: "columnOnRow",
		narration: "Build selects with options",
		sourcePath: {
			columns: "$.data.columns",
			rows: "$.data.data"
		},
		destinationPath: { jsonPath: "$.base.children" },
		templateKey: {
			columnKey: "buildSelect",
			rowKey: "buildOption"
		},
		func: "columnOnRow"
	},
	buildSelectOptions: {
		type: "single",
		narration: "Build select options",
		destinationPath: { jsonPath: "$.base.children" },
		sourcePath: "$.data.data",
		templateKey: "buildOption",
		func: "fromCollection"
	},
	buildOptionsArray: {
		type: "single",
		narration: "Build options array",
		destinationPath: { jsonPath: "$.base" },
		sourcePath: "$.data.data",
		templateKey: "buildOption",
		func: "fromCollection"
	},
	buildDataListWithOptions: {
		type: "columnOnRow",
		narration: "Build datalists with options",
		sourcePath: {
			columns: "$.data.columns",
			rows: "$.data.data"
		},
		destinationPath: { jsonPath: "$.base.children" },
		templateKey: {
			columnKey: "buildDataList",
			rowKey: "buildOption"
		},
		func: "columnOnRow"
	},
	buildAccordionItems: {
		type: "single",
		narration: "Build accordion items from array",
		destinationPath: { jsonPath: "$.base.children" },
		sourcePath: "$.data.items",
		templateKey: "buildAccordionItem",
		func: "fromCollection"
	},
	buildCardBody: {
		type: "single",
		narration: "Build card body content",
		destinationPath: {
			action: "push",
			jsonPath: "$.base..*[?@.attributes['data-role'] == 'card-body'].children"
		},
		sourcePath: "$.data",
		templateKey: "buildCardBodyTemplate",
		func: "applyTemplate"
	},
	buildCardHeader: {
		type: "single",
		narration: "Build card header content",
		destinationPath: {
			action: "push",
			jsonPath: "$.base..*[?@.attributes['data-role'] == 'card-header'].children"
		},
		sourcePath: "$.data",
		templateKey: "buildCardHeaderTemplate",
		func: "applyTemplate"
	},
	buildCardFooter: {
		type: "single",
		narration: "Build card footer content",
		destinationPath: {
			action: "push",
			jsonPath: "$.base..*[?@.attributes['data-role'] == 'card-footer'].children"
		},
		sourcePath: "$.data",
		templateKey: "buildCardFooterTemplate",
		func: "applyTemplate"
	},
	buildListItems: {
		type: "single",
		narration: "Build simple list items",
		destinationPath: { jsonPath: "$.base.children" },
		sourcePath: "$.data.items",
		templateKey: "buildListItemTemplate",
		func: "fromCollection"
	},
	buildListGroupItems: {
		type: "single",
		narration: "Build list-group items",
		destinationPath: { jsonPath: "$.base.children" },
		sourcePath: "$.data.items",
		templateKey: "buildListGroupItemTemplate",
		func: "fromCollection"
	},
	buildMenuItems: {
		type: "single",
		narration: "Build navigation menu items",
		destinationPath: { jsonPath: "$.base.children" },
		sourcePath: "$.data.items",
		templateKey: "buildMenuItemTemplate",
		func: "fromCollection"
	},
	buildMenuCards: {
		type: "single",
		narration: "Build menu cards grid",
		destinationPath: { jsonPath: "$.base.children" },
		sourcePath: "$.data.items",
		templateKey: "buildMenuCardItemTemplate",
		func: "fromCollection"
	},
	buildHeaderNavItems: {
		type: "single",
		narration: "Build header navigation list items",
		destinationPath: { jsonPath: "$.base..*[?@.attributes['data-role'] == 'header-nav-list'].children" },
		sourcePath: "$.data.items",
		templateKey: "buildHeaderNavItemTemplate",
		func: "fromCollection"
	},
	buildHeaderNavItemsResponsive: {
		type: "single",
		narration: "Build header navigation list items",
		destinationPath: { jsonPath: "$.base..*[?@.attributes['data-role'] == 'header-nav-list'].children" },
		sourcePath: "$.data.items",
		templateKey: "buildHeaderNavItemTemplateResponsive",
		func: "fromCollection"
	},
	insertMenuById: {
		narration: "Insert the existing headerBase menu into #menu-slot.",
		destinationPath: {
			fileName: "base",
			filePath: ["children"],
			action: "push",
			jsonPath: "$.base..*[?@.attributes.id == 'menu-slot'].children"
		},
		sourcePath: null,
		templateKey: "headerBase",
		func: null,
		skipIf: "$..*[?@.attributes['data-role'] == 'header-nav-list']"
	}
}, 
// ../json-renderers-run-instructions-steps/src/v20/single/guard/error.js
l = (e, t, n = {}) => {
	throw n.type === "multi" ? Error(`Invalid multi instruction "${e}" at step ${n.stepIndex + 1}: ${t}`) : Error(`Invalid single instruction "${e}": ${t}`);
}, 
// ../json-renderers-run-instructions-steps/src/v20/single/guard/func.js
u = /* @__PURE__ */ new Set([
	null,
	"applyTemplate",
	"fromCollection",
	"rowOnColumn",
	"columnOnRow"
]), d = (e, t, n) => {
	let r = (t) => l(e, t, n);
	(!t || typeof t != "object" || Array.isArray(t)) && r("expected an instruction object"), u.has(t.func) || r(`unsupported or missing func "${t.func}"`);
}, 
// ../json-renderers-run-instructions-steps/src/v20/single/guard/destinationPath.js
f = /* @__PURE__ */ new Set([
	"unshift",
	"push",
	"unshiftSerialToRows",
	"pushToRows"
]), p = (e, t, n) => {
	let r = (t) => l(e, t, n), i = t.destinationPath;
	(!i || typeof i != "object" || Array.isArray(i)) && r("destinationPath must be an object"), (typeof i.jsonPath != "string" || i.jsonPath.trim().length === 0) && r("destinationPath.jsonPath must be a non-empty string"), t.func === null && !f.has(i.action) && r(`unsupported or missing destinationPath.action "${i.action}"`);
}, m = {
	buildHeader: {
		tagName: "th",
		textContent: "${columnName}",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	tableSearchBar: {
		tagName: "div",
		attributes: { class: "row mb-3 align-items-center" },
		children: [
			{
				tagName: "div",
				attributes: { class: "col-md-4 d-flex align-items-center" },
				children: [{
					tagName: "h6",
					attributes: {
						class: "mb-0 fw-semibold text-secondary",
						id: "table-title"
					},
					textContent: "Items"
				}]
			},
			{
				tagName: "div",
				attributes: { class: "col-md-4 text-center d-flex align-items-center justify-content-center" },
				children: [{
					tagName: "span",
					attributes: {
						id: "search-feedback",
						class: "badge bg-white text-secondary border px-3 py-2 small fw-normal shadow-sm"
					},
					textContent: "Showing all records"
				}]
			},
			{
				tagName: "div",
				attributes: { class: "col-md-4" },
				children: [{
					tagName: "div",
					attributes: { class: "input-group" },
					children: [{
						tagName: "span",
						attributes: { class: "input-group-text bg-white" },
						children: [{
							tagName: "i",
							attributes: { class: "bi bi-search" },
							textContent: "🔍"
						}]
					}, {
						tagName: "input",
						attributes: {
							type: "text",
							id: "tableSearch",
							class: "form-control",
							placeholder: "Search table..."
						}
					}]
				}]
			}
		]
	},
	buildBodyTr: {
		tagName: "tr",
		attributes: { class: "align-middle" },
		children: []
	},
	buildColGroup: {
		tagName: "col",
		attributes: { width: "${width}" }
	},
	tableHeaderClickable: {
		tagName: "th",
		attributes: {
			class: "py-3 px-3 fw-semibold text-uppercase small user-select-none",
			role: "button",
			tabindex: "0",
			style: "cursor: pointer;",
			"data-column": "${columnName}",
			"data-sort-order": "none",
			"data-role": "sortable-header"
		},
		children: [{
			tagName: "span",
			attributes: { class: "d-inline-flex align-items-center gap-2" },
			children: [{
				tagName: "span",
				textContent: "${columnName}"
			}, {
				tagName: "span",
				textContent: "⇅",
				attributes: {
					class: "small opacity-75",
					"data-role": "sort-indicator"
				}
			}]
		}]
	},
	buildFooter: {
		tagName: "td",
		children: [{
			tagName: "input",
			attributes: {
				type: "text",
				placeholder: "enter ${columnName}",
				name: "${columnName}",
				id: "${columnName}",
				list: "${columnName}",
				class: "form-control"
			}
		}]
	},
	buildBodyCell: {
		tagName: "td",
		textContent: "${rowValue}",
		attributes: { class: "py-3 px-3 text-secondary" }
	},
	button: {
		tagName: "button",
		textContent: "${columnName}",
		attributes: { class: "btn btn-primary btn-sm" }
	},
	buttonCell: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			textContent: "${agg:count}",
			attributes: { class: "btn btn-primary btn-sm" }
		}]
	},
	optionsButtonCell: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			textContent: "show",
			attributes: { class: "btn btn-primary btn-sm ks-btn-show" }
		}]
	},
	buildOption: {
		tagName: "option",
		textContent: "${rowValue}",
		attributes: { value: "${rowValue}" }
	},
	buildSelect: {
		tagName: "select",
		attributes: {
			id: "${columnName}",
			name: "${columnName}",
			"data-name": "${columnName}",
			class: "form-select shadow-sm mb-3"
		},
		children: []
	},
	buildDataList: {
		tagName: "datalist",
		attributes: {
			id: "${columnName}",
			"data-name": "${columnName}"
		},
		children: []
	},
	buildFormField: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${columnName}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold text-capitalize"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "text",
				id: "${columnName}",
				name: "${columnName}",
				placeholder: "Enter ${columnName}...",
				class: "form-control"
			}
		}]
	},
	emptyCell: {
		tagName: "td",
		children: []
	},
	headerSerialCell: {
		tagName: "th",
		textContent: "#",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	colGroupForSerial: {
		tagName: "col",
		attributes: { width: "50px" }
	},
	colGroupForOption: {
		tagName: "col",
		attributes: { width: "100px" }
	},
	headerForOption: {
		tagName: "th",
		textContent: "options",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	tdWithButtonSaveWarning: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			textContent: "save",
			attributes: { class: "btn btn-warning btn-sm ks-btn-save" }
		}]
	},
	tableSearch: {
		tagName: "div",
		attributes: { class: "row mb-3 justify-content-end" },
		children: [{
			tagName: "div",
			attributes: { class: "col-md-4" },
			children: [{
				tagName: "div",
				attributes: { class: "input-group" },
				children: [{
					tagName: "span",
					attributes: { class: "input-group-text bg-white" },
					children: [{
						tagName: "i",
						attributes: { class: "bi bi-search" },
						textContent: "🔍"
					}]
				}, {
					tagName: "input",
					attributes: {
						type: "text",
						id: "tableSearch",
						class: "form-control",
						placeholder: "Search table..."
					}
				}]
			}]
		}]
	},
	tableWithSearch: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-withSearch-id"
		},
		children: [{
			tagName: "div",
			attributes: {
				class: "row mb-3 align-items-center",
				"data-role": "search-toolbar"
			},
			children: [
				{
					tagName: "div",
					attributes: {
						class: "col-md-4 d-flex align-items-center",
						"data-role": "search-label-slot"
					},
					children: []
				},
				{
					tagName: "div",
					attributes: {
						class: "col-md-4 text-center d-flex align-items-center justify-content-center",
						"data-role": "search-helper-slot"
					},
					children: []
				},
				{
					tagName: "div",
					attributes: {
						class: "col-md-4",
						"data-role": "search-input-slot"
					},
					children: []
				}
			]
		}, {
			tagName: "div",
			attributes: { id: "table-content-container" },
			children: [{
				tagName: "table",
				attributes: {
					class: "table table-hover table-striped align-middle border mb-0",
					id: "table-withSearch-table-id"
				},
				children: [
					{
						tagName: "colgroup",
						attributes: {
							"data-role": "table-colgroup",
							id: "table-simple-colgroup-id"
						},
						children: []
					},
					{
						tagName: "thead",
						attributes: {
							class: "table-dark",
							"data-role": "table-header",
							id: "table-simple-header-id"
						},
						children: [{
							tagName: "tr",
							attributes: {
								"data-role": "table-header-row",
								id: "table-simple-header-row-id"
							},
							children: []
						}]
					},
					{
						tagName: "tbody",
						attributes: {
							"data-role": "table-body",
							id: "table-simple-body-id"
						},
						children: []
					}
				]
			}]
		}]
	},
	tableSimple: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-parent-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-tag-id"
			},
			children: [
				{
					tagName: "colgroup",
					attributes: {
						"data-role": "table-colgroup",
						id: "table-colgroup-id"
					},
					children: []
				},
				{
					tagName: "thead",
					attributes: {
						class: "table-dark",
						"data-role": "table-header",
						id: "table-header-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-header-row",
							id: "table-header-row-id"
						},
						children: []
					}]
				},
				{
					tagName: "tbody",
					attributes: {
						"data-role": "table-body",
						id: "table-body-id"
					},
					children: []
				}
			]
		}]
	},
	tableWithFooter: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-parent-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-tag-id"
			},
			children: [
				{
					tagName: "colgroup",
					attributes: {
						"data-role": "table-colgroup",
						id: "table-colgroup-id"
					},
					children: []
				},
				{
					tagName: "thead",
					attributes: {
						class: "table-dark",
						"data-role": "table-header",
						id: "table-header-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-header-row",
							id: "table-header-row-id"
						},
						children: []
					}]
				},
				{
					tagName: "tbody",
					attributes: {
						"data-role": "table-body",
						id: "table-body-id"
					},
					children: []
				},
				{
					tagName: "tfoot",
					attributes: {
						"data-role": "table-footer",
						id: "table-footer-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-footer-row",
							id: "table-footer-row-id"
						},
						children: []
					}]
				}
			]
		}]
	},
	tableBodyOnly: {
		tagName: "table",
		attributes: {
			class: "table table-hover table-striped align-middle border mb-0",
			id: "table-tag-id"
		},
		children: [{
			tagName: "tbody",
			attributes: {
				"data-role": "table-body",
				id: "table-body-id"
			},
			children: []
		}]
	},
	tableBodyOnly1: {
		tagName: "tbody",
		attributes: {
			"data-role": "table-body",
			id: "table-body-only-id"
		},
		children: []
	},
	tableFooterOnly: {
		tagName: "tfoot",
		attributes: {
			"data-role": "table-footer",
			id: "table-footer-only-id"
		},
		children: [{
			tagName: "tr",
			attributes: {
				"data-role": "table-footer-row",
				id: "table-footer-only-footer-row-id"
			},
			children: []
		}]
	},
	tableHeaderOnly: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-parent-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-tag-id"
			},
			children: [{
				tagName: "colgroup",
				attributes: {
					"data-role": "table-colgroup",
					id: "table-colgroup-id"
				},
				children: []
			}, {
				tagName: "thead",
				attributes: {
					class: "table-dark",
					"data-role": "table-header",
					id: "table-header-id"
				},
				children: [{
					tagName: "tr",
					attributes: {
						"data-role": "table-header-row",
						id: "table-header-row-id"
					},
					children: []
				}]
			}]
		}]
	},
	tableHeaderOnly1: {
		tagName: "table",
		attributes: {
			class: "table table-hover table-striped align-middle border mb-0",
			id: "table-header-only-id"
		},
		children: [
			{
				tagName: "colgroup",
				attributes: {
					"data-role": "table-colgroup",
					id: "table-header-only-colgroup-id"
				},
				children: []
			},
			{
				tagName: "thead",
				attributes: {
					class: "table-dark",
					"data-role": "table-header",
					id: "table-header-only-header-id"
				},
				children: [{
					tagName: "tr",
					attributes: {
						"data-role": "table-header-row",
						id: "table-header-only-header-row-id"
					},
					children: []
				}]
			},
			{
				tagName: "tbody",
				attributes: {
					"data-role": "table-body",
					id: "table-header-only-body-id"
				},
				children: []
			}
		]
	},
	tableHeaderAndFooter: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-simple-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-simple-table-id"
			},
			children: [
				{
					tagName: "colgroup",
					attributes: {
						"data-role": "table-colgroup",
						id: "table-simple-colgroup-id"
					},
					children: []
				},
				{
					tagName: "thead",
					attributes: {
						class: "table-dark",
						"data-role": "table-header",
						id: "table-simple-header-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-header-row",
							id: "table-simple-header-row-id"
						},
						children: []
					}]
				},
				{
					tagName: "tbody",
					attributes: {
						"data-role": "table-body",
						id: "table-simple-body-id"
					},
					children: []
				},
				{
					tagName: "tfoot",
					attributes: {
						"data-role": "table-footer",
						id: "table-simple-footer-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-footer-row",
							id: "table-simple-footer-row-id"
						},
						children: []
					}]
				}
			]
		}]
	},
	selectBase: {
		tagName: "div",
		attributes: {
			"data-role": "select-container",
			id: "select-base-id"
		},
		children: []
	},
	dataListBase: {
		tagName: "div",
		attributes: {
			"data-role": "datalist-container",
			id: "data-list-base-id"
		},
		children: []
	},
	dataListSimple: {
		tagName: "div",
		attributes: {
			"data-role": "datalist-container",
			id: "data-list-simple-id"
		},
		children: []
	},
	selectOptionsOnlyBase: [],
	searchInputBase: {
		tagName: "div",
		attributes: {
			class: "d-flex align-items-center gap-2",
			id: "search-input-base-id"
		},
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				class: "form-label mb-0 text-nowrap fw-semibold",
				for: "${id}",
				id: "search-input-label-id"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "search",
				placeholder: "${placeholder}",
				class: "form-control",
				id: "search-input-field-id"
			}
		}]
	},
	formBase: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border-0",
			id: "form-base-id"
		},
		children: [
			{
				tagName: "div",
				attributes: {
					class: "card-header bg-white py-3 border-bottom d-flex justify-content-between align-items-center",
					id: "form-base-header-id"
				},
				children: [{
					tagName: "h2",
					textContent: "Data Entry Form",
					attributes: {
						class: "h5 fw-bold mb-0 text-dark",
						id: "form-base-title-id"
					}
				}]
			},
			{
				tagName: "div",
				attributes: {
					class: "card-body p-4",
					id: "form-base-body-id"
				},
				children: [{
					tagName: "form",
					attributes: {
						id: "form-base-form-id",
						"data-role": "form-body"
					},
					children: []
				}]
			},
			{
				tagName: "div",
				attributes: {
					class: "card-footer bg-light px-4 py-3 d-flex justify-content-end gap-2",
					id: "form-base-footer-id"
				},
				children: [{
					tagName: "button",
					textContent: "Reset",
					attributes: {
						type: "reset",
						class: "btn btn-outline-secondary",
						id: "form-base-reset-button-id"
					}
				}, {
					tagName: "button",
					textContent: "Submit",
					attributes: {
						type: "submit",
						class: "btn btn-primary",
						id: "form-base-submit-button-id"
					}
				}]
			}
		]
	},
	formSimple: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border-0",
			id: "form-simple-id"
		},
		children: [
			{
				tagName: "div",
				attributes: {
					class: "card-header bg-white py-3 border-bottom d-flex justify-content-between align-items-center",
					id: "form-simple-header-id"
				},
				children: [{
					tagName: "h2",
					textContent: "Data Entry Form",
					attributes: {
						class: "h5 fw-bold mb-0 text-dark",
						id: "form-simple-title-id"
					}
				}]
			},
			{
				tagName: "div",
				attributes: {
					class: "card-body p-4",
					id: "form-simple-body-id"
				},
				children: [{
					tagName: "form",
					attributes: {
						id: "form-simple-form-id",
						"data-role": "form-body"
					},
					children: []
				}]
			},
			{
				tagName: "div",
				attributes: {
					class: "card-footer bg-light px-4 py-3 d-flex justify-content-end gap-2",
					id: "form-simple-footer-id"
				},
				children: [{
					tagName: "button",
					textContent: "Reset",
					attributes: {
						type: "reset",
						class: "btn btn-outline-secondary",
						id: "form-simple-reset-button-id"
					}
				}, {
					tagName: "button",
					textContent: "Submit",
					attributes: {
						type: "submit",
						class: "btn btn-primary",
						id: "form-simple-submit-button-id"
					}
				}]
			}
		]
	},
	searchToolbar: {
		tagName: "div",
		attributes: {
			class: "row mb-3 align-items-center",
			"data-role": "search-toolbar"
		},
		children: [
			{
				tagName: "div",
				attributes: {
					class: "col-md-4 d-flex align-items-center",
					"data-role": "search-label-slot"
				},
				children: []
			},
			{
				tagName: "div",
				attributes: {
					class: "col-md-4 text-center d-flex align-items-center justify-content-center",
					"data-role": "search-helper-slot"
				},
				children: []
			},
			{
				tagName: "div",
				attributes: {
					class: "col-md-4",
					"data-role": "search-input-slot"
				},
				children: []
			}
		]
	},
	searchLabel: {
		tagName: "h6",
		textContent: "Items",
		attributes: {
			class: "mb-0 fw-semibold text-secondary",
			id: "table-title"
		}
	},
	searchHelper: {
		tagName: "span",
		textContent: "Showing all records",
		attributes: {
			id: "search-feedback",
			class: "badge bg-white text-secondary border px-3 py-2 small fw-normal shadow-sm"
		}
	},
	searchInput: {
		tagName: "div",
		attributes: { class: "input-group" },
		children: [{
			tagName: "span",
			attributes: { class: "input-group-text bg-white" },
			children: [{
				tagName: "i",
				attributes: { class: "bi bi-search" },
				textContent: "🔍"
			}]
		}, {
			tagName: "input",
			attributes: {
				type: "text",
				id: "tableSearch",
				class: "form-control",
				placeholder: "Search table..."
			}
		}]
	},
	optionsEditButtonCell: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			textContent: "edit",
			attributes: { class: "btn btn-secondary btn-sm ks-btn-edit" }
		}]
	},
	optionsDeleteButtonCell: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			textContent: "delete",
			attributes: { class: "btn btn-danger btn-sm ks-btn-delete" }
		}]
	},
	headerForEditOption: {
		tagName: "th",
		textContent: "edit",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	headerForDeleteOption: {
		tagName: "th",
		textContent: "delete",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	colGroupForEditOption: {
		tagName: "col",
		attributes: { width: "80px" }
	},
	colGroupForDeleteOption: {
		tagName: "col",
		attributes: { width: "90px" }
	},
	tableWithFooterParent: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-with-footer-parent-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-with-footer-id"
			},
			children: [
				{
					tagName: "colgroup",
					attributes: {
						"data-role": "table-colgroup",
						id: "table-with-footer-colgroup-id"
					},
					children: []
				},
				{
					tagName: "thead",
					attributes: {
						class: "table-dark",
						"data-role": "table-header",
						id: "table-with-footer-header-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-header-row",
							id: "table-with-footer-header-row-id"
						},
						children: []
					}]
				},
				{
					tagName: "tbody",
					attributes: {
						"data-role": "table-body",
						id: "table-with-footer-body-id"
					},
					children: []
				},
				{
					tagName: "tfoot",
					attributes: {
						"data-role": "table-footer",
						id: "table-with-footer-footer-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-footer-row",
							id: "table-with-footer-footer-row-id"
						},
						children: []
					}]
				}
			]
		}]
	},
	tableWithSearchAndFooter: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-with-search-footer-parent-id"
		},
		children: [{
			tagName: "div",
			attributes: {
				class: "row mb-3 align-items-center",
				"data-role": "search-toolbar"
			},
			children: [
				{
					tagName: "div",
					attributes: {
						class: "col-md-4 d-flex align-items-center",
						"data-role": "search-label-slot"
					},
					children: []
				},
				{
					tagName: "div",
					attributes: {
						class: "col-md-4 text-center d-flex align-items-center justify-content-center",
						"data-role": "search-helper-slot"
					},
					children: []
				},
				{
					tagName: "div",
					attributes: {
						class: "col-md-4",
						"data-role": "search-input-slot"
					},
					children: []
				}
			]
		}, {
			tagName: "div",
			attributes: { id: "table-content-container" },
			children: [{
				tagName: "table",
				attributes: {
					class: "table table-hover table-striped align-middle border mb-0",
					id: "table-with-footer-id"
				},
				children: [
					{
						tagName: "colgroup",
						attributes: {
							"data-role": "table-colgroup",
							id: "table-with-footer-colgroup-id"
						},
						children: []
					},
					{
						tagName: "thead",
						attributes: {
							class: "table-dark",
							"data-role": "table-header",
							id: "table-with-footer-header-id"
						},
						children: [{
							tagName: "tr",
							attributes: {
								"data-role": "table-header-row",
								id: "table-with-footer-header-row-id"
							},
							children: []
						}]
					},
					{
						tagName: "tbody",
						attributes: {
							"data-role": "table-body",
							id: "table-with-footer-body-id"
						},
						children: []
					},
					{
						tagName: "tfoot",
						attributes: {
							"data-role": "table-footer",
							id: "table-with-footer-footer-id"
						},
						children: [{
							tagName: "tr",
							attributes: {
								"data-role": "table-footer-row",
								id: "table-with-footer-footer-row-id"
							},
							children: []
						}]
					}
				]
			}]
		}]
	},
	accordionSimple: {
		tagName: "div",
		attributes: {
			class: "accordion shadow-sm rounded-3 border",
			id: "accordion-parent-id",
			"data-role": "accordion-parent"
		},
		children: []
	},
	accordionFlush: {
		tagName: "div",
		attributes: {
			class: "accordion accordion-flush shadow-sm rounded-3 border",
			id: "accordion-parent-id",
			"data-role": "accordion-parent"
		},
		children: []
	},
	buildAccordionItem: {
		tagName: "div",
		attributes: {
			class: "accordion-item",
			"data-role": "accordion-item"
		},
		children: [{
			tagName: "h2",
			attributes: {
				class: "accordion-header",
				id: "heading-${id}"
			},
			children: [{
				tagName: "button",
				attributes: {
					class: "accordion-button collapsed",
					type: "button",
					"data-bs-toggle": "collapse",
					"data-bs-target": "#collapse-${id}",
					"aria-expanded": "false",
					"aria-controls": "collapse-${id}"
				},
				textContent: "${title}"
			}]
		}, {
			tagName: "div",
			attributes: {
				id: "collapse-${id}",
				class: "accordion-collapse collapse",
				"aria-labelledby": "heading-${id}",
				"data-bs-parent": "#accordion-parent-id",
				"data-role": "accordion-collapse"
			},
			children: [{
				tagName: "div",
				attributes: { class: "accordion-body text-secondary" },
				textContent: "${content}"
			}]
		}]
	},
	cardSimple: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border rounded-3",
			id: "card-parent-id",
			"data-role": "card-parent"
		},
		children: [{
			tagName: "div",
			attributes: {
				class: "card-body p-4",
				"data-role": "card-body"
			},
			children: []
		}]
	},
	cardWithHeader: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border rounded-3",
			id: "card-parent-id",
			"data-role": "card-parent"
		},
		children: [{
			tagName: "div",
			attributes: {
				class: "card-header bg-white py-3 fw-bold border-bottom",
				"data-role": "card-header"
			},
			children: []
		}, {
			tagName: "div",
			attributes: {
				class: "card-body p-4",
				"data-role": "card-body"
			},
			children: []
		}]
	},
	cardWithFooter: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border rounded-3",
			id: "card-parent-id",
			"data-role": "card-parent"
		},
		children: [
			{
				tagName: "div",
				attributes: {
					class: "card-header bg-white py-3 fw-bold border-bottom",
					"data-role": "card-header"
				},
				children: []
			},
			{
				tagName: "div",
				attributes: {
					class: "card-body p-4",
					"data-role": "card-body"
				},
				children: []
			},
			{
				tagName: "div",
				attributes: {
					class: "card-footer bg-light py-3 border-top",
					"data-role": "card-footer"
				},
				children: []
			}
		]
	},
	cardImageTop: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border rounded-3 overflow-hidden",
			id: "card-parent-id",
			"data-role": "card-parent"
		},
		children: [{
			tagName: "img",
			attributes: {
				class: "card-img-top",
				src: "${imageSrc}",
				alt: "${imageAlt}",
				"data-role": "card-img"
			}
		}, {
			tagName: "div",
			attributes: {
				class: "card-body p-4",
				"data-role": "card-body"
			},
			children: []
		}]
	},
	buildCardBodyTemplate: {
		tagName: "div",
		attributes: { class: "card-content" },
		children: [{
			tagName: "h5",
			attributes: { class: "card-title fw-bold text-dark mb-2" },
			textContent: "${title}"
		}, {
			tagName: "p",
			attributes: { class: "card-text text-secondary mb-3" },
			textContent: "${text}"
		}]
	},
	buildCardHeaderTemplate: {
		tagName: "span",
		attributes: { class: "card-header-title text-dark" },
		textContent: "${headerTitle}"
	},
	buildCardFooterTemplate: {
		tagName: "small",
		attributes: { class: "text-muted" },
		textContent: "${footerText}"
	},
	listSimple: {
		tagName: "ul",
		attributes: {
			class: "list-unstyled mb-0",
			id: "list-parent-id",
			"data-role": "list-parent"
		},
		children: []
	},
	listGroup: {
		tagName: "ul",
		attributes: {
			class: "list-group shadow-sm",
			id: "list-group-parent-id",
			"data-role": "list-group-parent"
		},
		children: []
	},
	listOrdered: {
		tagName: "ol",
		attributes: {
			class: "list-group list-group-numbered shadow-sm",
			id: "list-ordered-parent-id",
			"data-role": "list-group-parent"
		},
		children: []
	},
	menuSimple: {
		tagName: "ul",
		attributes: {
			class: "nav nav-pills flex-column bg-white p-3 rounded-3 shadow-sm border",
			id: "menu-parent-id",
			"data-role": "menu-parent"
		},
		children: []
	},
	menuCardsBase: {
		tagName: "div",
		attributes: {
			class: "row g-4",
			id: "menu-cards-parent-id",
			"data-role": "menu-cards-parent"
		},
		children: []
	},
	buildListItemTemplate: {
		tagName: "li",
		attributes: {
			class: "py-2 px-3 border-bottom d-flex align-items-center text-secondary",
			"data-role": "list-item"
		},
		textContent: "${text}"
	},
	buildListGroupItemTemplate: {
		tagName: "li",
		attributes: {
			class: "list-group-item d-flex justify-content-between align-items-center py-3",
			"data-role": "list-group-item"
		},
		children: [{
			tagName: "span",
			textContent: "${text}"
		}, {
			tagName: "span",
			attributes: { class: "badge bg-primary rounded-pill px-3 py-2" },
			textContent: "${badge}"
		}]
	},
	buildMenuItemTemplate: {
		tagName: "li",
		attributes: {
			class: "nav-item mb-1",
			"data-role": "menu-item"
		},
		children: [{
			tagName: "a",
			attributes: {
				class: "nav-link text-dark fw-medium",
				href: "${href}"
			},
			textContent: "${text}"
		}]
	},
	buildMenuCardItemTemplate: {
		tagName: "div",
		attributes: {
			class: "col-md-4 col-sm-6",
			"data-role": "menu-card-col"
		},
		children: [{
			tagName: "div",
			attributes: { class: "card h-100 shadow-sm border rounded-3" },
			children: [{
				tagName: "div",
				attributes: { class: "card-body p-4 d-flex flex-column" },
				children: [
					{
						tagName: "h5",
						attributes: { class: "card-title fw-bold text-primary mb-2" },
						textContent: "${title}"
					},
					{
						tagName: "p",
						attributes: { class: "card-text text-muted small flex-grow-1" },
						textContent: "${description}"
					},
					{
						tagName: "a",
						attributes: {
							class: "btn btn-outline-primary btn-sm mt-3",
							href: "${href}"
						},
						textContent: "${actionText}"
					}
				]
			}]
		}]
	},
	buildFormFieldNative_hidden: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				dirname: "${dirname}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}"
			}
		}]
	},
	buildFormFieldNative_text: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				dirname: "${dirname}",
				list: "${list}",
				maxlength: "${maxlength}",
				minlength: "${minlength}",
				pattern: "${pattern}",
				placeholder: "${placeholder}",
				readonly: "${readonly}",
				required: "${required}",
				size: "${size}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_search: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				dirname: "${dirname}",
				list: "${list}",
				maxlength: "${maxlength}",
				minlength: "${minlength}",
				pattern: "${pattern}",
				placeholder: "${placeholder}",
				readonly: "${readonly}",
				required: "${required}",
				size: "${size}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_tel: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				dirname: "${dirname}",
				list: "${list}",
				maxlength: "${maxlength}",
				minlength: "${minlength}",
				pattern: "${pattern}",
				placeholder: "${placeholder}",
				readonly: "${readonly}",
				required: "${required}",
				size: "${size}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_url: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				dirname: "${dirname}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				maxlength: "${maxlength}",
				minlength: "${minlength}",
				pattern: "${pattern}",
				placeholder: "${placeholder}",
				readonly: "${readonly}",
				required: "${required}",
				size: "${size}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_email: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				dirname: "${dirname}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				maxlength: "${maxlength}",
				minlength: "${minlength}",
				multiple: "${multiple}",
				pattern: "${pattern}",
				placeholder: "${placeholder}",
				readonly: "${readonly}",
				required: "${required}",
				size: "${size}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_password: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocomplete: "${autocomplete}",
				dirname: "${dirname}",
				maxlength: "${maxlength}",
				minlength: "${minlength}",
				pattern: "${pattern}",
				placeholder: "${placeholder}",
				readonly: "${readonly}",
				required: "${required}",
				size: "${size}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_date: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				max: "${max}",
				min: "${min}",
				readonly: "${readonly}",
				required: "${required}",
				step: "${step}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_month: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				max: "${max}",
				min: "${min}",
				readonly: "${readonly}",
				required: "${required}",
				step: "${step}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_week: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				max: "${max}",
				min: "${min}",
				readonly: "${readonly}",
				required: "${required}",
				step: "${step}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_time: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				max: "${max}",
				min: "${min}",
				readonly: "${readonly}",
				required: "${required}",
				step: "${step}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_datetime_local: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				max: "${max}",
				min: "${min}",
				readonly: "${readonly}",
				required: "${required}",
				step: "${step}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_number: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				max: "${max}",
				min: "${min}",
				placeholder: "${placeholder}",
				readonly: "${readonly}",
				required: "${required}",
				step: "${step}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_range: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				max: "${max}",
				min: "${min}",
				step: "${step}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_color: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				alpha: "${alpha}",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				colorspace: "${colorspace}",
				list: "${list}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_checkbox: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				checked: "${checked}",
				required: "${required}",
				switch: "${switch}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_radio: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				checked: "${checked}",
				required: "${required}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_file: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				accept: "${accept}",
				capture: "${capture}",
				multiple: "${multiple}",
				required: "${required}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_submit: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				formaction: "${formaction}",
				formenctype: "${formenctype}",
				formmethod: "${formmethod}",
				formnovalidate: "${formnovalidate}",
				formtarget: "${formtarget}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_image: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				alt: "${alt}",
				formaction: "${formaction}",
				formenctype: "${formenctype}",
				formmethod: "${formmethod}",
				formnovalidate: "${formnovalidate}",
				formtarget: "${formtarget}",
				height: "${height}",
				src: "${src}",
				width: "${width}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_reset: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_button: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				popovertarget: "${popovertarget}",
				popovertargetaction: "${popovertargetaction}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	bootstrapHeader: {
		tagName: "header",
		children: [{
			tagName: "div",
			attributes: { class: "px-3 py-2 text-bg-dark border-bottom" },
			children: [{
				tagName: "div",
				attributes: { class: "container" },
				children: [{
					tagName: "div",
					attributes: { class: "d-flex flex-wrap align-items-center justify-content-center justify-content-lg-start" },
					children: [{
						tagName: "a",
						attributes: {
							href: "/",
							class: "d-flex align-items-center my-2 my-lg-0 me-lg-auto text-white text-decoration-none",
							"aria-label": "Bootstrap home"
						},
						children: [{
							tagName: "i",
							attributes: {
								class: "bi bi-bootstrap-fill fs-2",
								"aria-hidden": "true"
							}
						}]
					}, {
						tagName: "ul",
						attributes: { class: "nav col-12 col-lg-auto my-2 justify-content-center my-md-0 text-small" },
						children: [{
							tagName: "li",
							children: [{
								tagName: "a",
								attributes: {
									href: "#",
									class: "nav-link text-secondary text-center"
								},
								children: [{
									tagName: "i",
									attributes: {
										class: "bi bi-house fs-4 d-block mx-auto mb-1",
										"aria-hidden": "true"
									}
								}, "Home"]
							}]
						}, {
							tagName: "li",
							children: [{
								tagName: "a",
								attributes: {
									href: "#",
									class: "nav-link text-white text-center",
									id: "renderId",
									role: "button"
								},
								children: [{
									tagName: "i",
									attributes: {
										class: "bi bi-table fs-4 d-block mx-auto mb-1",
										"aria-hidden": "true"
									}
								}, "Render"]
							}]
						}]
					}]
				}]
			}]
		}]
	},
	headerBase: {
		tagName: "header",
		children: [{
			tagName: "div",
			attributes: { class: "px-3 py-2 text-bg-dark border-bottom" },
			children: [{
				tagName: "div",
				attributes: { class: "container" },
				children: [{
					tagName: "div",
					attributes: { class: "d-flex flex-wrap align-items-center justify-content-center justify-content-lg-start" },
					children: [{
						tagName: "a",
						attributes: {
							href: "/",
							class: "d-flex align-items-center my-2 my-lg-0 me-lg-auto text-white text-decoration-none",
							"aria-label": "Bootstrap home"
						},
						children: [{
							tagName: "i",
							attributes: {
								class: "bi bi-bootstrap-fill fs-2",
								"aria-hidden": "true"
							}
						}]
					}, {
						tagName: "ul",
						attributes: {
							class: "nav col-12 col-lg-auto my-2 justify-content-center my-md-0 text-small",
							"data-role": "header-nav-list"
						},
						children: []
					}]
				}]
			}]
		}]
	},
	buildHeaderNavItemTemplate: {
		tagName: "li",
		children: [{
			tagName: "a",
			attributes: {
				id: "${id}",
				href: "${href}",
				class: "nav-link text-white text-center"
			},
			children: [{
				tagName: "i",
				attributes: {
					class: "${class}",
					"aria-hidden": "true"
				}
			}, "${label}"]
		}]
	},
	buildHeaderNavItemTemplateResponsive: {
		tagName: "li",
		attributes: { class: "nav-item" },
		children: [{
			tagName: "a",
			attributes: {
				id: "${id}",
				href: "${href}",
				class: "nav-link text-white d-flex flex-row-reverse justify-content-between align-items-center gap-2 flex-lg-column text-lg-center"
			},
			children: [{
				tagName: "i",
				attributes: {
					class: "${class} me-0 me-lg-auto ms-auto mb-0 mb-lg-1",
					"aria-hidden": "true"
				}
			}, "${label}"]
		}]
	}
}, 
// node_modules/declarative-spec/src/v11/meta.js
ee = {
	name: "declarative-spec",
	version: "1.11.1"
}, 
// node_modules/declarative-spec/src/v11/register.js
h = (e) => {
	typeof globalThis < "u" && (globalThis.ks ??= {}, globalThis.ks.declarative ??= {}, globalThis.ks.declarative.spec = {
		meta: ee,
		data: e
	});
}, 
// node_modules/declarative-spec/src/v11/index.js
g = m;
h(m);
var te = (e, t, n) => {
	let r = (t) => l(e, t, n), i = (e, t) => {
		typeof e == "string" && e.trim().length > 0 || r(`${t} must be a non-empty string`), g[e] === void 0 && r(`template was not found for ${t} "${e}"`);
	};
	if (t.func === "rowOnColumn" || t.func === "columnOnRow") {
		let e = t.templateKey;
		(!e || typeof e != "object" || Array.isArray(e)) && r("templateKey must contain rowKey and columnKey"), i(e.rowKey, "templateKey.rowKey"), i(e.columnKey, "templateKey.columnKey");
	} else i(t.templateKey, "templateKey");
}, 
// ../json-renderers-run-instructions-steps/src/v20/single/guard/sourcePath.js
_ = (e) => typeof e == "string" && e.trim().length > 0, ne = (e, t, n) => {
	let r = (t) => l(e, t, n);
	if (t.func === null) return;
	if (t.func === "applyTemplate" || t.func === "fromCollection") {
		_(t.sourcePath) || r("sourcePath must be a non-empty string");
		return;
	}
	let i = t.sourcePath;
	(!i || typeof i != "object" || Array.isArray(i)) && r("sourcePath must contain rows and columns paths"), _(i.rows) && _(i.columns) || r("sourcePath.rows and sourcePath.columns must be non-empty strings");
}, 
// ../json-renderers-run-instructions-steps/src/v20/single/guard/index.js
v = (e, t, n = { type: "single" }) => (d(e, t, n), p(e, t, n), te(e, t, n), ne(e, t, n), t), y = {
	buildHeader: {
		tagName: "th",
		textContent: "${columnName}",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	tableSearchBar: {
		tagName: "div",
		attributes: { class: "row mb-3 align-items-center" },
		children: [
			{
				tagName: "div",
				attributes: { class: "col-md-4 d-flex align-items-center" },
				children: [{
					tagName: "h6",
					attributes: {
						class: "mb-0 fw-semibold text-secondary",
						id: "table-title"
					},
					textContent: "Items"
				}]
			},
			{
				tagName: "div",
				attributes: { class: "col-md-4 text-center d-flex align-items-center justify-content-center" },
				children: [{
					tagName: "span",
					attributes: {
						id: "search-feedback",
						class: "badge bg-white text-secondary border px-3 py-2 small fw-normal shadow-sm"
					},
					textContent: "Showing all records"
				}]
			},
			{
				tagName: "div",
				attributes: { class: "col-md-4" },
				children: [{
					tagName: "div",
					attributes: { class: "input-group" },
					children: [{
						tagName: "span",
						attributes: { class: "input-group-text bg-white" },
						children: [{
							tagName: "i",
							attributes: { class: "bi bi-search" },
							textContent: "🔍"
						}]
					}, {
						tagName: "input",
						attributes: {
							type: "text",
							id: "tableSearch",
							class: "form-control",
							placeholder: "Search table..."
						}
					}]
				}]
			}
		]
	},
	buildBodyTr: {
		tagName: "tr",
		attributes: { class: "align-middle" },
		children: []
	},
	buildColGroup: {
		tagName: "col",
		attributes: { width: "${width}" }
	},
	tableHeaderClickable: {
		tagName: "th",
		attributes: {
			class: "py-3 px-3 fw-semibold text-uppercase small user-select-none",
			role: "button",
			tabindex: "0",
			style: "cursor: pointer;",
			"data-column": "${columnName}",
			"data-sort-order": "none",
			"data-role": "sortable-header"
		},
		children: [{
			tagName: "span",
			attributes: { class: "d-inline-flex align-items-center gap-2" },
			children: [{
				tagName: "span",
				textContent: "${columnName}"
			}, {
				tagName: "span",
				textContent: "⇅",
				attributes: {
					class: "small opacity-75",
					"data-role": "sort-indicator"
				}
			}]
		}]
	},
	buildFooter: {
		tagName: "td",
		children: [{
			tagName: "input",
			attributes: {
				type: "text",
				placeholder: "enter ${columnName}",
				name: "${columnName}",
				id: "${columnName}",
				list: "${columnName}",
				class: "form-control"
			}
		}]
	},
	buildBodyCell: {
		tagName: "td",
		textContent: "${rowValue}",
		attributes: { class: "py-3 px-3 text-secondary" }
	},
	button: {
		tagName: "button",
		textContent: "${columnName}",
		attributes: { class: "btn btn-primary btn-sm" }
	},
	buttonCell: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			textContent: "${agg:count}",
			attributes: { class: "btn btn-primary btn-sm" }
		}]
	},
	optionsButtonCell: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			textContent: "show",
			attributes: { class: "btn btn-primary btn-sm ks-btn-show" }
		}]
	},
	buildOption: {
		tagName: "option",
		textContent: "${rowValue}",
		attributes: { value: "${rowValue}" }
	},
	buildSelect: {
		tagName: "select",
		attributes: {
			id: "${columnName}",
			name: "${columnName}",
			"data-name": "${columnName}",
			class: "form-select shadow-sm mb-3"
		},
		children: []
	},
	buildDataList: {
		tagName: "datalist",
		attributes: {
			id: "${columnName}",
			"data-name": "${columnName}"
		},
		children: []
	},
	buildFormField: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${columnName}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold text-capitalize"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "text",
				id: "${columnName}",
				name: "${columnName}",
				placeholder: "Enter ${columnName}...",
				class: "form-control"
			}
		}]
	},
	emptyCell: {
		tagName: "td",
		children: []
	},
	headerSerialCell: {
		tagName: "th",
		textContent: "#",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	colGroupForSerial: {
		tagName: "col",
		attributes: { width: "50px" }
	},
	colGroupForOption: {
		tagName: "col",
		attributes: { width: "100px" }
	},
	headerForOption: {
		tagName: "th",
		textContent: "options",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	tdWithButtonSaveWarning: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			textContent: "save",
			attributes: { class: "btn btn-warning btn-sm ks-btn-save" }
		}]
	},
	tableSearch: {
		tagName: "div",
		attributes: { class: "row mb-3 justify-content-end" },
		children: [{
			tagName: "div",
			attributes: { class: "col-md-4" },
			children: [{
				tagName: "div",
				attributes: { class: "input-group" },
				children: [{
					tagName: "span",
					attributes: { class: "input-group-text bg-white" },
					children: [{
						tagName: "i",
						attributes: { class: "bi bi-search" },
						textContent: "🔍"
					}]
				}, {
					tagName: "input",
					attributes: {
						type: "text",
						id: "tableSearch",
						class: "form-control",
						placeholder: "Search table..."
					}
				}]
			}]
		}]
	},
	tableWithSearch: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-withSearch-id"
		},
		children: [{
			tagName: "div",
			attributes: {
				class: "row mb-3 align-items-center",
				"data-role": "search-toolbar"
			},
			children: [
				{
					tagName: "div",
					attributes: {
						class: "col-md-4 d-flex align-items-center",
						"data-role": "search-label-slot"
					},
					children: []
				},
				{
					tagName: "div",
					attributes: {
						class: "col-md-4 text-center d-flex align-items-center justify-content-center",
						"data-role": "search-helper-slot"
					},
					children: []
				},
				{
					tagName: "div",
					attributes: {
						class: "col-md-4",
						"data-role": "search-input-slot"
					},
					children: []
				}
			]
		}, {
			tagName: "div",
			attributes: { id: "table-content-container" },
			children: [{
				tagName: "table",
				attributes: {
					class: "table table-hover table-striped align-middle border mb-0",
					id: "table-withSearch-table-id"
				},
				children: [
					{
						tagName: "colgroup",
						attributes: {
							"data-role": "table-colgroup",
							id: "table-simple-colgroup-id"
						},
						children: []
					},
					{
						tagName: "thead",
						attributes: {
							class: "table-dark",
							"data-role": "table-header",
							id: "table-simple-header-id"
						},
						children: [{
							tagName: "tr",
							attributes: {
								"data-role": "table-header-row",
								id: "table-simple-header-row-id"
							},
							children: []
						}]
					},
					{
						tagName: "tbody",
						attributes: {
							"data-role": "table-body",
							id: "table-simple-body-id"
						},
						children: []
					}
				]
			}]
		}]
	},
	tableSimple: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-parent-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-tag-id"
			},
			children: [
				{
					tagName: "colgroup",
					attributes: {
						"data-role": "table-colgroup",
						id: "table-colgroup-id"
					},
					children: []
				},
				{
					tagName: "thead",
					attributes: {
						class: "table-dark",
						"data-role": "table-header",
						id: "table-header-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-header-row",
							id: "table-header-row-id"
						},
						children: []
					}]
				},
				{
					tagName: "tbody",
					attributes: {
						"data-role": "table-body",
						id: "table-body-id"
					},
					children: []
				}
			]
		}]
	},
	tableWithFooter: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-parent-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-tag-id"
			},
			children: [
				{
					tagName: "colgroup",
					attributes: {
						"data-role": "table-colgroup",
						id: "table-colgroup-id"
					},
					children: []
				},
				{
					tagName: "thead",
					attributes: {
						class: "table-dark",
						"data-role": "table-header",
						id: "table-header-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-header-row",
							id: "table-header-row-id"
						},
						children: []
					}]
				},
				{
					tagName: "tbody",
					attributes: {
						"data-role": "table-body",
						id: "table-body-id"
					},
					children: []
				},
				{
					tagName: "tfoot",
					attributes: {
						"data-role": "table-footer",
						id: "table-footer-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-footer-row",
							id: "table-footer-row-id"
						},
						children: []
					}]
				}
			]
		}]
	},
	tableBodyOnly: {
		tagName: "table",
		attributes: {
			class: "table table-hover table-striped align-middle border mb-0",
			id: "table-tag-id"
		},
		children: [{
			tagName: "tbody",
			attributes: {
				"data-role": "table-body",
				id: "table-body-id"
			},
			children: []
		}]
	},
	tableBodyOnly1: {
		tagName: "tbody",
		attributes: {
			"data-role": "table-body",
			id: "table-body-only-id"
		},
		children: []
	},
	tableFooterOnly: {
		tagName: "tfoot",
		attributes: {
			"data-role": "table-footer",
			id: "table-footer-only-id"
		},
		children: [{
			tagName: "tr",
			attributes: {
				"data-role": "table-footer-row",
				id: "table-footer-only-footer-row-id"
			},
			children: []
		}]
	},
	tableHeaderOnly: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-parent-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-tag-id"
			},
			children: [{
				tagName: "colgroup",
				attributes: {
					"data-role": "table-colgroup",
					id: "table-colgroup-id"
				},
				children: []
			}, {
				tagName: "thead",
				attributes: {
					class: "table-dark",
					"data-role": "table-header",
					id: "table-header-id"
				},
				children: [{
					tagName: "tr",
					attributes: {
						"data-role": "table-header-row",
						id: "table-header-row-id"
					},
					children: []
				}]
			}]
		}]
	},
	tableHeaderOnly1: {
		tagName: "table",
		attributes: {
			class: "table table-hover table-striped align-middle border mb-0",
			id: "table-header-only-id"
		},
		children: [
			{
				tagName: "colgroup",
				attributes: {
					"data-role": "table-colgroup",
					id: "table-header-only-colgroup-id"
				},
				children: []
			},
			{
				tagName: "thead",
				attributes: {
					class: "table-dark",
					"data-role": "table-header",
					id: "table-header-only-header-id"
				},
				children: [{
					tagName: "tr",
					attributes: {
						"data-role": "table-header-row",
						id: "table-header-only-header-row-id"
					},
					children: []
				}]
			},
			{
				tagName: "tbody",
				attributes: {
					"data-role": "table-body",
					id: "table-header-only-body-id"
				},
				children: []
			}
		]
	},
	tableHeaderAndFooter: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-simple-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-simple-table-id"
			},
			children: [
				{
					tagName: "colgroup",
					attributes: {
						"data-role": "table-colgroup",
						id: "table-simple-colgroup-id"
					},
					children: []
				},
				{
					tagName: "thead",
					attributes: {
						class: "table-dark",
						"data-role": "table-header",
						id: "table-simple-header-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-header-row",
							id: "table-simple-header-row-id"
						},
						children: []
					}]
				},
				{
					tagName: "tbody",
					attributes: {
						"data-role": "table-body",
						id: "table-simple-body-id"
					},
					children: []
				},
				{
					tagName: "tfoot",
					attributes: {
						"data-role": "table-footer",
						id: "table-simple-footer-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-footer-row",
							id: "table-simple-footer-row-id"
						},
						children: []
					}]
				}
			]
		}]
	},
	selectBase: {
		tagName: "div",
		attributes: {
			"data-role": "select-container",
			id: "select-base-id"
		},
		children: []
	},
	dataListBase: {
		tagName: "div",
		attributes: {
			"data-role": "datalist-container",
			id: "data-list-base-id"
		},
		children: []
	},
	dataListSimple: {
		tagName: "div",
		attributes: {
			"data-role": "datalist-container",
			id: "data-list-simple-id"
		},
		children: []
	},
	selectOptionsOnlyBase: [],
	searchInputBase: {
		tagName: "div",
		attributes: {
			class: "d-flex align-items-center gap-2",
			id: "search-input-base-id"
		},
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				class: "form-label mb-0 text-nowrap fw-semibold",
				for: "${id}",
				id: "search-input-label-id"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "search",
				placeholder: "${placeholder}",
				class: "form-control",
				id: "search-input-field-id"
			}
		}]
	},
	formBase: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border-0",
			id: "form-base-id"
		},
		children: [
			{
				tagName: "div",
				attributes: {
					class: "card-header bg-white py-3 border-bottom d-flex justify-content-between align-items-center",
					id: "form-base-header-id"
				},
				children: [{
					tagName: "h2",
					textContent: "Data Entry Form",
					attributes: {
						class: "h5 fw-bold mb-0 text-dark",
						id: "form-base-title-id"
					}
				}]
			},
			{
				tagName: "div",
				attributes: {
					class: "card-body p-4",
					id: "form-base-body-id"
				},
				children: [{
					tagName: "form",
					attributes: {
						id: "form-base-form-id",
						"data-role": "form-body"
					},
					children: []
				}]
			},
			{
				tagName: "div",
				attributes: {
					class: "card-footer bg-light px-4 py-3 d-flex justify-content-end gap-2",
					id: "form-base-footer-id"
				},
				children: [{
					tagName: "button",
					textContent: "Reset",
					attributes: {
						type: "reset",
						class: "btn btn-outline-secondary",
						id: "form-base-reset-button-id"
					}
				}, {
					tagName: "button",
					textContent: "Submit",
					attributes: {
						type: "submit",
						class: "btn btn-primary",
						id: "form-base-submit-button-id"
					}
				}]
			}
		]
	},
	formSimple: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border-0",
			id: "form-simple-id"
		},
		children: [
			{
				tagName: "div",
				attributes: {
					class: "card-header bg-white py-3 border-bottom d-flex justify-content-between align-items-center",
					id: "form-simple-header-id"
				},
				children: [{
					tagName: "h2",
					textContent: "Data Entry Form",
					attributes: {
						class: "h5 fw-bold mb-0 text-dark",
						id: "form-simple-title-id"
					}
				}]
			},
			{
				tagName: "div",
				attributes: {
					class: "card-body p-4",
					id: "form-simple-body-id"
				},
				children: [{
					tagName: "form",
					attributes: {
						id: "form-simple-form-id",
						"data-role": "form-body"
					},
					children: []
				}]
			},
			{
				tagName: "div",
				attributes: {
					class: "card-footer bg-light px-4 py-3 d-flex justify-content-end gap-2",
					id: "form-simple-footer-id"
				},
				children: [{
					tagName: "button",
					textContent: "Reset",
					attributes: {
						type: "reset",
						class: "btn btn-outline-secondary",
						id: "form-simple-reset-button-id"
					}
				}, {
					tagName: "button",
					textContent: "Submit",
					attributes: {
						type: "submit",
						class: "btn btn-primary",
						id: "form-simple-submit-button-id"
					}
				}]
			}
		]
	},
	searchToolbar: {
		tagName: "div",
		attributes: {
			class: "row mb-3 align-items-center",
			"data-role": "search-toolbar"
		},
		children: [
			{
				tagName: "div",
				attributes: {
					class: "col-md-4 d-flex align-items-center",
					"data-role": "search-label-slot"
				},
				children: []
			},
			{
				tagName: "div",
				attributes: {
					class: "col-md-4 text-center d-flex align-items-center justify-content-center",
					"data-role": "search-helper-slot"
				},
				children: []
			},
			{
				tagName: "div",
				attributes: {
					class: "col-md-4",
					"data-role": "search-input-slot"
				},
				children: []
			}
		]
	},
	searchLabel: {
		tagName: "h6",
		textContent: "Items",
		attributes: {
			class: "mb-0 fw-semibold text-secondary",
			id: "table-title"
		}
	},
	searchHelper: {
		tagName: "span",
		textContent: "Showing all records",
		attributes: {
			id: "search-feedback",
			class: "badge bg-white text-secondary border px-3 py-2 small fw-normal shadow-sm"
		}
	},
	searchInput: {
		tagName: "div",
		attributes: { class: "input-group" },
		children: [{
			tagName: "span",
			attributes: { class: "input-group-text bg-white" },
			children: [{
				tagName: "i",
				attributes: { class: "bi bi-search" },
				textContent: "🔍"
			}]
		}, {
			tagName: "input",
			attributes: {
				type: "text",
				id: "tableSearch",
				class: "form-control",
				placeholder: "Search table..."
			}
		}]
	},
	optionsEditButtonCell: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			textContent: "edit",
			attributes: { class: "btn btn-secondary btn-sm ks-btn-edit" }
		}]
	},
	optionsDeleteButtonCell: {
		tagName: "td",
		attributes: { class: "py-2 px-3 text-center" },
		children: [{
			tagName: "button",
			textContent: "delete",
			attributes: { class: "btn btn-danger btn-sm ks-btn-delete" }
		}]
	},
	headerForEditOption: {
		tagName: "th",
		textContent: "edit",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	headerForDeleteOption: {
		tagName: "th",
		textContent: "delete",
		attributes: { class: "py-3 px-3 fw-semibold text-uppercase small" }
	},
	colGroupForEditOption: {
		tagName: "col",
		attributes: { width: "80px" }
	},
	colGroupForDeleteOption: {
		tagName: "col",
		attributes: { width: "90px" }
	},
	tableWithFooterParent: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-with-footer-parent-id"
		},
		children: [{
			tagName: "table",
			attributes: {
				class: "table table-hover table-striped align-middle border mb-0",
				id: "table-with-footer-id"
			},
			children: [
				{
					tagName: "colgroup",
					attributes: {
						"data-role": "table-colgroup",
						id: "table-with-footer-colgroup-id"
					},
					children: []
				},
				{
					tagName: "thead",
					attributes: {
						class: "table-dark",
						"data-role": "table-header",
						id: "table-with-footer-header-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-header-row",
							id: "table-with-footer-header-row-id"
						},
						children: []
					}]
				},
				{
					tagName: "tbody",
					attributes: {
						"data-role": "table-body",
						id: "table-with-footer-body-id"
					},
					children: []
				},
				{
					tagName: "tfoot",
					attributes: {
						"data-role": "table-footer",
						id: "table-with-footer-footer-id"
					},
					children: [{
						tagName: "tr",
						attributes: {
							"data-role": "table-footer-row",
							id: "table-with-footer-footer-row-id"
						},
						children: []
					}]
				}
			]
		}]
	},
	tableWithSearchAndFooter: {
		tagName: "div",
		attributes: {
			"data-role": "table-parent",
			id: "table-with-search-footer-parent-id"
		},
		children: [{
			tagName: "div",
			attributes: {
				class: "row mb-3 align-items-center",
				"data-role": "search-toolbar"
			},
			children: [
				{
					tagName: "div",
					attributes: {
						class: "col-md-4 d-flex align-items-center",
						"data-role": "search-label-slot"
					},
					children: []
				},
				{
					tagName: "div",
					attributes: {
						class: "col-md-4 text-center d-flex align-items-center justify-content-center",
						"data-role": "search-helper-slot"
					},
					children: []
				},
				{
					tagName: "div",
					attributes: {
						class: "col-md-4",
						"data-role": "search-input-slot"
					},
					children: []
				}
			]
		}, {
			tagName: "div",
			attributes: { id: "table-content-container" },
			children: [{
				tagName: "table",
				attributes: {
					class: "table table-hover table-striped align-middle border mb-0",
					id: "table-with-footer-id"
				},
				children: [
					{
						tagName: "colgroup",
						attributes: {
							"data-role": "table-colgroup",
							id: "table-with-footer-colgroup-id"
						},
						children: []
					},
					{
						tagName: "thead",
						attributes: {
							class: "table-dark",
							"data-role": "table-header",
							id: "table-with-footer-header-id"
						},
						children: [{
							tagName: "tr",
							attributes: {
								"data-role": "table-header-row",
								id: "table-with-footer-header-row-id"
							},
							children: []
						}]
					},
					{
						tagName: "tbody",
						attributes: {
							"data-role": "table-body",
							id: "table-with-footer-body-id"
						},
						children: []
					},
					{
						tagName: "tfoot",
						attributes: {
							"data-role": "table-footer",
							id: "table-with-footer-footer-id"
						},
						children: [{
							tagName: "tr",
							attributes: {
								"data-role": "table-footer-row",
								id: "table-with-footer-footer-row-id"
							},
							children: []
						}]
					}
				]
			}]
		}]
	},
	accordionSimple: {
		tagName: "div",
		attributes: {
			class: "accordion shadow-sm rounded-3 border",
			id: "accordion-parent-id",
			"data-role": "accordion-parent"
		},
		children: []
	},
	accordionFlush: {
		tagName: "div",
		attributes: {
			class: "accordion accordion-flush shadow-sm rounded-3 border",
			id: "accordion-parent-id",
			"data-role": "accordion-parent"
		},
		children: []
	},
	buildAccordionItem: {
		tagName: "div",
		attributes: {
			class: "accordion-item",
			"data-role": "accordion-item"
		},
		children: [{
			tagName: "h2",
			attributes: {
				class: "accordion-header",
				id: "heading-${id}"
			},
			children: [{
				tagName: "button",
				attributes: {
					class: "accordion-button collapsed",
					type: "button",
					"data-bs-toggle": "collapse",
					"data-bs-target": "#collapse-${id}",
					"aria-expanded": "false",
					"aria-controls": "collapse-${id}"
				},
				textContent: "${title}"
			}]
		}, {
			tagName: "div",
			attributes: {
				id: "collapse-${id}",
				class: "accordion-collapse collapse",
				"aria-labelledby": "heading-${id}",
				"data-bs-parent": "#accordion-parent-id",
				"data-role": "accordion-collapse"
			},
			children: [{
				tagName: "div",
				attributes: { class: "accordion-body text-secondary" },
				textContent: "${content}"
			}]
		}]
	},
	cardSimple: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border rounded-3",
			id: "card-parent-id",
			"data-role": "card-parent"
		},
		children: [{
			tagName: "div",
			attributes: {
				class: "card-body p-4",
				"data-role": "card-body"
			},
			children: []
		}]
	},
	cardWithHeader: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border rounded-3",
			id: "card-parent-id",
			"data-role": "card-parent"
		},
		children: [{
			tagName: "div",
			attributes: {
				class: "card-header bg-white py-3 fw-bold border-bottom",
				"data-role": "card-header"
			},
			children: []
		}, {
			tagName: "div",
			attributes: {
				class: "card-body p-4",
				"data-role": "card-body"
			},
			children: []
		}]
	},
	cardWithFooter: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border rounded-3",
			id: "card-parent-id",
			"data-role": "card-parent"
		},
		children: [
			{
				tagName: "div",
				attributes: {
					class: "card-header bg-white py-3 fw-bold border-bottom",
					"data-role": "card-header"
				},
				children: []
			},
			{
				tagName: "div",
				attributes: {
					class: "card-body p-4",
					"data-role": "card-body"
				},
				children: []
			},
			{
				tagName: "div",
				attributes: {
					class: "card-footer bg-light py-3 border-top",
					"data-role": "card-footer"
				},
				children: []
			}
		]
	},
	cardImageTop: {
		tagName: "div",
		attributes: {
			class: "card shadow-sm border rounded-3 overflow-hidden",
			id: "card-parent-id",
			"data-role": "card-parent"
		},
		children: [{
			tagName: "img",
			attributes: {
				class: "card-img-top",
				src: "${imageSrc}",
				alt: "${imageAlt}",
				"data-role": "card-img"
			}
		}, {
			tagName: "div",
			attributes: {
				class: "card-body p-4",
				"data-role": "card-body"
			},
			children: []
		}]
	},
	buildCardBodyTemplate: {
		tagName: "div",
		attributes: { class: "card-content" },
		children: [{
			tagName: "h5",
			attributes: { class: "card-title fw-bold text-dark mb-2" },
			textContent: "${title}"
		}, {
			tagName: "p",
			attributes: { class: "card-text text-secondary mb-3" },
			textContent: "${text}"
		}]
	},
	buildCardHeaderTemplate: {
		tagName: "span",
		attributes: { class: "card-header-title text-dark" },
		textContent: "${headerTitle}"
	},
	buildCardFooterTemplate: {
		tagName: "small",
		attributes: { class: "text-muted" },
		textContent: "${footerText}"
	},
	listSimple: {
		tagName: "ul",
		attributes: {
			class: "list-unstyled mb-0",
			id: "list-parent-id",
			"data-role": "list-parent"
		},
		children: []
	},
	listGroup: {
		tagName: "ul",
		attributes: {
			class: "list-group shadow-sm",
			id: "list-group-parent-id",
			"data-role": "list-group-parent"
		},
		children: []
	},
	listOrdered: {
		tagName: "ol",
		attributes: {
			class: "list-group list-group-numbered shadow-sm",
			id: "list-ordered-parent-id",
			"data-role": "list-group-parent"
		},
		children: []
	},
	menuSimple: {
		tagName: "ul",
		attributes: {
			class: "nav nav-pills flex-column bg-white p-3 rounded-3 shadow-sm border",
			id: "menu-parent-id",
			"data-role": "menu-parent"
		},
		children: []
	},
	menuCardsBase: {
		tagName: "div",
		attributes: {
			class: "row g-4",
			id: "menu-cards-parent-id",
			"data-role": "menu-cards-parent"
		},
		children: []
	},
	buildListItemTemplate: {
		tagName: "li",
		attributes: {
			class: "py-2 px-3 border-bottom d-flex align-items-center text-secondary",
			"data-role": "list-item"
		},
		textContent: "${text}"
	},
	buildListGroupItemTemplate: {
		tagName: "li",
		attributes: {
			class: "list-group-item d-flex justify-content-between align-items-center py-3",
			"data-role": "list-group-item"
		},
		children: [{
			tagName: "span",
			textContent: "${text}"
		}, {
			tagName: "span",
			attributes: { class: "badge bg-primary rounded-pill px-3 py-2" },
			textContent: "${badge}"
		}]
	},
	buildMenuItemTemplate: {
		tagName: "li",
		attributes: {
			class: "nav-item mb-1",
			"data-role": "menu-item"
		},
		children: [{
			tagName: "a",
			attributes: {
				class: "nav-link text-dark fw-medium",
				href: "${href}"
			},
			textContent: "${text}"
		}]
	},
	buildMenuCardItemTemplate: {
		tagName: "div",
		attributes: {
			class: "col-md-4 col-sm-6",
			"data-role": "menu-card-col"
		},
		children: [{
			tagName: "div",
			attributes: { class: "card h-100 shadow-sm border rounded-3" },
			children: [{
				tagName: "div",
				attributes: { class: "card-body p-4 d-flex flex-column" },
				children: [
					{
						tagName: "h5",
						attributes: { class: "card-title fw-bold text-primary mb-2" },
						textContent: "${title}"
					},
					{
						tagName: "p",
						attributes: { class: "card-text text-muted small flex-grow-1" },
						textContent: "${description}"
					},
					{
						tagName: "a",
						attributes: {
							class: "btn btn-outline-primary btn-sm mt-3",
							href: "${href}"
						},
						textContent: "${actionText}"
					}
				]
			}]
		}]
	},
	buildFormFieldNative_hidden: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				dirname: "${dirname}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}"
			}
		}]
	},
	buildFormFieldNative_text: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				dirname: "${dirname}",
				list: "${list}",
				maxlength: "${maxlength}",
				minlength: "${minlength}",
				pattern: "${pattern}",
				placeholder: "${placeholder}",
				readonly: "${readonly}",
				required: "${required}",
				size: "${size}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_search: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				dirname: "${dirname}",
				list: "${list}",
				maxlength: "${maxlength}",
				minlength: "${minlength}",
				pattern: "${pattern}",
				placeholder: "${placeholder}",
				readonly: "${readonly}",
				required: "${required}",
				size: "${size}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_tel: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				dirname: "${dirname}",
				list: "${list}",
				maxlength: "${maxlength}",
				minlength: "${minlength}",
				pattern: "${pattern}",
				placeholder: "${placeholder}",
				readonly: "${readonly}",
				required: "${required}",
				size: "${size}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_url: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				dirname: "${dirname}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				maxlength: "${maxlength}",
				minlength: "${minlength}",
				pattern: "${pattern}",
				placeholder: "${placeholder}",
				readonly: "${readonly}",
				required: "${required}",
				size: "${size}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_email: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				dirname: "${dirname}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				maxlength: "${maxlength}",
				minlength: "${minlength}",
				multiple: "${multiple}",
				pattern: "${pattern}",
				placeholder: "${placeholder}",
				readonly: "${readonly}",
				required: "${required}",
				size: "${size}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_password: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocomplete: "${autocomplete}",
				dirname: "${dirname}",
				maxlength: "${maxlength}",
				minlength: "${minlength}",
				pattern: "${pattern}",
				placeholder: "${placeholder}",
				readonly: "${readonly}",
				required: "${required}",
				size: "${size}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_date: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				max: "${max}",
				min: "${min}",
				readonly: "${readonly}",
				required: "${required}",
				step: "${step}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_month: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				max: "${max}",
				min: "${min}",
				readonly: "${readonly}",
				required: "${required}",
				step: "${step}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_week: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				max: "${max}",
				min: "${min}",
				readonly: "${readonly}",
				required: "${required}",
				step: "${step}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_time: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				max: "${max}",
				min: "${min}",
				readonly: "${readonly}",
				required: "${required}",
				step: "${step}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_datetime_local: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				max: "${max}",
				min: "${min}",
				readonly: "${readonly}",
				required: "${required}",
				step: "${step}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_number: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				max: "${max}",
				min: "${min}",
				placeholder: "${placeholder}",
				readonly: "${readonly}",
				required: "${required}",
				step: "${step}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_range: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				list: "${list}",
				max: "${max}",
				min: "${min}",
				step: "${step}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_color: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				alpha: "${alpha}",
				autocapitalize: "${autocapitalize}",
				autocomplete: "${autocomplete}",
				colorspace: "${colorspace}",
				list: "${list}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_checkbox: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				checked: "${checked}",
				required: "${required}",
				switch: "${switch}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_radio: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				checked: "${checked}",
				required: "${required}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_file: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				accept: "${accept}",
				capture: "${capture}",
				multiple: "${multiple}",
				required: "${required}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_submit: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				formaction: "${formaction}",
				formenctype: "${formenctype}",
				formmethod: "${formmethod}",
				formnovalidate: "${formnovalidate}",
				formtarget: "${formtarget}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_image: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				alt: "${alt}",
				formaction: "${formaction}",
				formenctype: "${formenctype}",
				formmethod: "${formmethod}",
				formnovalidate: "${formnovalidate}",
				formtarget: "${formtarget}",
				height: "${height}",
				src: "${src}",
				width: "${width}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_reset: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	buildFormFieldNative_button: {
		tagName: "div",
		attributes: { class: "mb-3" },
		children: [{
			tagName: "label",
			textContent: "${label}",
			attributes: {
				for: "${columnName}",
				class: "form-label fw-semibold"
			}
		}, {
			tagName: "input",
			attributes: {
				type: "${type}",
				id: "${columnName}",
				name: "${name}",
				class: "form-control",
				popovertarget: "${popovertarget}",
				popovertargetaction: "${popovertargetaction}",
				value: "${value}",
				disabled: "${disabled}",
				form: "${form}",
				title: "${title}",
				tabindex: "${tabindex}",
				autofocus: "${autofocus}"
			}
		}]
	},
	bootstrapHeader: {
		tagName: "header",
		children: [{
			tagName: "div",
			attributes: { class: "px-3 py-2 text-bg-dark border-bottom" },
			children: [{
				tagName: "div",
				attributes: { class: "container" },
				children: [{
					tagName: "div",
					attributes: { class: "d-flex flex-wrap align-items-center justify-content-center justify-content-lg-start" },
					children: [{
						tagName: "a",
						attributes: {
							href: "/",
							class: "d-flex align-items-center my-2 my-lg-0 me-lg-auto text-white text-decoration-none",
							"aria-label": "Bootstrap home"
						},
						children: [{
							tagName: "i",
							attributes: {
								class: "bi bi-bootstrap-fill fs-2",
								"aria-hidden": "true"
							}
						}]
					}, {
						tagName: "ul",
						attributes: { class: "nav col-12 col-lg-auto my-2 justify-content-center my-md-0 text-small" },
						children: [{
							tagName: "li",
							children: [{
								tagName: "a",
								attributes: {
									href: "#",
									class: "nav-link text-secondary text-center"
								},
								children: [{
									tagName: "i",
									attributes: {
										class: "bi bi-house fs-4 d-block mx-auto mb-1",
										"aria-hidden": "true"
									}
								}, "Home"]
							}]
						}, {
							tagName: "li",
							children: [{
								tagName: "a",
								attributes: {
									href: "#",
									class: "nav-link text-white text-center",
									id: "renderId",
									role: "button"
								},
								children: [{
									tagName: "i",
									attributes: {
										class: "bi bi-table fs-4 d-block mx-auto mb-1",
										"aria-hidden": "true"
									}
								}, "Render"]
							}]
						}]
					}]
				}]
			}]
		}]
	},
	headerBase: {
		tagName: "header",
		children: [{
			tagName: "div",
			attributes: { class: "px-3 py-2 text-bg-dark border-bottom" },
			children: [{
				tagName: "div",
				attributes: { class: "container" },
				children: [{
					tagName: "div",
					attributes: { class: "d-flex flex-wrap align-items-center justify-content-center justify-content-lg-start" },
					children: [{
						tagName: "a",
						attributes: {
							href: "/",
							class: "d-flex align-items-center my-2 my-lg-0 me-lg-auto text-white text-decoration-none",
							"aria-label": "Bootstrap home"
						},
						children: [{
							tagName: "i",
							attributes: {
								class: "bi bi-bootstrap-fill fs-2",
								"aria-hidden": "true"
							}
						}]
					}, {
						tagName: "ul",
						attributes: {
							class: "nav col-12 col-lg-auto my-2 justify-content-center my-md-0 text-small",
							"data-role": "header-nav-list"
						},
						children: []
					}]
				}]
			}]
		}]
	},
	buildHeaderNavItemTemplate: {
		tagName: "li",
		children: [{
			tagName: "a",
			attributes: {
				id: "${id}",
				href: "${href}",
				class: "nav-link text-white text-center"
			},
			children: [{
				tagName: "i",
				attributes: {
					class: "${class}",
					"aria-hidden": "true"
				}
			}, "${label}"]
		}]
	},
	buildHeaderNavItemTemplateResponsive: {
		tagName: "li",
		attributes: { class: "nav-item" },
		children: [{
			tagName: "a",
			attributes: {
				id: "${id}",
				href: "${href}",
				class: "nav-link text-white d-flex flex-row-reverse justify-content-between align-items-center gap-2 flex-lg-column text-lg-center"
			},
			children: [{
				tagName: "i",
				attributes: {
					class: "${class} me-0 me-lg-auto ms-auto mb-0 mb-lg-1",
					"aria-hidden": "true"
				}
			}, "${label}"]
		}]
	}
}, 
// node_modules/declarative-spec/src/v11/meta.js
re = {
	name: "declarative-spec",
	version: "1.11.1"
}, 
// node_modules/declarative-spec/src/v11/register.js
ie = (e) => {
	typeof globalThis < "u" && (globalThis.ks ??= {}, globalThis.ks.declarative ??= {}, globalThis.ks.declarative.spec = {
		meta: re,
		data: e
	});
}, 
// node_modules/declarative-spec/src/v11/index.js
ae = y;
ie(y);
// node_modules/jsonpathly/dist/index.mjs
var oe = Object.defineProperty, se = Object.getOwnPropertySymbols, ce = Object.prototype.hasOwnProperty, le = Object.prototype.propertyIsEnumerable, ue = Math.pow, de = (e, t, n) => t in e ? oe(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, b = (e, t) => {
	for (var n in t ||= {}) ce.call(t, n) && de(e, n, t[n]);
	if (se) for (var n of se(t)) le.call(t, n) && de(e, n, t[n]);
	return e;
}, et = class extends Error {
	constructor(e, t, n) {
		super(n), this.name = "JSONPathSyntaxError", this.line = e, this.charPositionInLine = t, this.msg = n;
	}
}, tt = class extends Error {
	constructor() {
		super(...arguments), this.name = "JSONPathLimitError";
	}
}, x = () => void 0, nt = (e, t, n, r) => {
	if (r(), typeof e == "string" && typeof t == "string" && e.length === t.length && r(e.length), e === t) return !0;
	if (e === null || t === null || e === void 0 || t === void 0 || typeof e != typeof t || Array.isArray(e) !== Array.isArray(t)) return !1;
	if (Array.isArray(e) && Array.isArray(t)) {
		let r = C(e);
		return r === C(t) && (n.push({
			x: e,
			y: t,
			keys: null,
			length: r,
			i: 0
		}), !0);
	}
	if (typeof e == "object" && typeof t == "object") {
		let i = st(e), a = st(t);
		return r(i.length + a.length), i.length === a.length && (n.push({
			x: e,
			y: t,
			keys: i,
			length: i.length,
			i: 0
		}), !0);
	}
	return !1;
}, rt = (e, t, n = x) => {
	let r = [];
	if (!nt(e, t, r, n)) return !1;
	for (; r.length > 0;) {
		let e = r[r.length - 1];
		if (e.i >= e.length) r.pop();
		else if (e.keys === null) {
			let t = e.i++;
			if (!nt(it(e.x, t), it(e.y, t), r, n)) return !1;
		} else {
			let t = e.i++, i = e.keys[t], a = e.x, o = e.y;
			if (n(i.length), !S(o, i) || !S(a, i)) return !1;
			let s = a[i];
			if (!S(o, i) || !nt(s, o[i], r, n)) return !1;
		}
	}
	return !0;
}, S = (e, t) => Object.prototype.hasOwnProperty.call(e, t), it = (e, t) => S(e, t) ? e[t] : void 0, at = 16383, ot = 1e3, st = (e) => {
	let t = Object.keys(e);
	for (let e of t) if (e.length > ot) throw new tt(`Member name too long (maximum ${ot} characters)`);
	return t;
}, C = (e) => {
	let t = e.length;
	if (!Number.isSafeInteger(t) || t < 0 || t > 0xffffffff) throw TypeError("Invalid array length");
	return t;
}, ct = (e) => e instanceof RangeError && /call stack/i.test(e.message), w = (e) => Array.isArray(e), lt = (e) => e instanceof RangeError && /Invalid (string|array|typed array) length|maximum size exceeded/i.test(e.message), ut = (e) => {
	if (typeof e != "object" || !e) return !1;
	let t = Object.getPrototypeOf(e);
	return t !== null && Object.getPrototypeOf(t) === null;
}, dt = (e) => typeof e == "number", T = (e) => typeof e == "string", E = (e) => e !== void 0;
function en(e) {
	if (!e || e.length === 0) return null;
	let t = null;
	for (let n = e.length - 1; n >= 0; n--) t = {
		type: "subscript",
		value: e[n],
		next: t
	};
	return t;
}
function tn(e, t, n) {
	return t.reduce((e, t) => n(e, t), e);
}
var nn = class extends SyntaxError {
	constructor(e, t, n, r) {
		super(e), this.expected = t, this.found = n, this.location = r, this.name = "SyntaxError";
	}
	format(e) {
		let t = "Error: " + this.message;
		if (this.location) {
			let n = null, r = e.find((e) => e.source === this.location.source);
			r && (n = r.text.split(/\r\n|\n|\r/g));
			let i = this.location.start, a = this.location.source && typeof this.location.source.offset == "function" ? this.location.source.offset(i) : i, o = this.location.source + ":" + a.line + ":" + a.column;
			if (n) {
				let e = this.location.end, r = "".padEnd(a.line.toString().length, " "), s = n[i.line - 1], c = (i.line === e.line ? e.column : s.length + 1) - i.column || 1;
				t += "\n --> " + o + "\n" + r + " |\n" + a.line + " | " + s + "\n" + r + " | " + "".padEnd(i.column - 1, " ") + "".padEnd(c, "^");
			} else t += "\n at " + o;
		}
		return t;
	}
	static buildMessage(e, t) {
		function n(e) {
			return e.codePointAt(0).toString(16).toUpperCase();
		}
		let r = Object.prototype.hasOwnProperty.call(RegExp.prototype, "unicode") ? /* @__PURE__ */ RegExp("[\\p{C}\\p{Mn}\\p{Mc}]", "gu") : null;
		function i(e) {
			return r ? e.replace(r, (e) => "\\u{" + n(e) + "}") : e;
		}
		function a(e) {
			return i(e.replace(/\\/g, "\\\\").replace(/"/g, "\\\"").replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, (e) => "\\x0" + n(e)).replace(/[\x10-\x1F\x7F-\x9F]/g, (e) => "\\x" + n(e)));
		}
		function o(e) {
			return i(e.replace(/\\/g, "\\\\").replace(/\]/g, "\\]").replace(/\^/g, "\\^").replace(/-/g, "\\-").replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, (e) => "\\x0" + n(e)).replace(/[\x10-\x1F\x7F-\x9F]/g, (e) => "\\x" + n(e)));
		}
		let s = {
			literal(e) {
				return "\"" + a(e.text) + "\"";
			},
			class(e) {
				let t = e.parts.map((e) => Array.isArray(e) ? o(e[0]) + "-" + o(e[1]) : o(e));
				return "[" + (e.inverted ? "^" : "") + t.join("") + "]" + (e.unicode ? "u" : "");
			},
			any() {
				return "any character";
			},
			end() {
				return "end of input";
			},
			other(e) {
				return e.description;
			}
		};
		function c(e) {
			return s[e.type](e);
		}
		return "Expected " + function(e) {
			let t = e.map(c);
			if (t.sort(), t.length > 0) {
				let e = 1;
				for (let n = 1; n < t.length; n++) t[n - 1] !== t[n] && (t[e] = t[n], e++);
				t.length = e;
			}
			switch (t.length) {
				case 1: return t[0];
				case 2: return t[0] + " or " + t[1];
				default: return t.slice(0, -1).join(", ") + ", or " + t[t.length - 1];
			}
		}(e) + " but " + (t ? "\"" + a(t) + "\"" : "end of input") + " found.";
	}
};
function rn(e, t) {
	t = t === void 0 ? {} : t;
	let n = {}, r = t.grammarSource, i = { jsonpath: cc }, a = cc, o = "length", s = "count", c = "match", l = "search", u = "value", d = "subsetof", f = "anyof", p = "noneof", m = "sizeof", ee = "size", h = "empty", g = "true", te = "false", _ = "null", ne = /^[,\]]/, v = /^[+\-]/, y = /^[*\/]/, re = /^[a-zA-Z_]/, ie = /^[\x80-\uFFFF_]/, ae = /^[a-zA-Z0-9_]/, oe = /^[0-9@$\-]/, se = /^[^\/\\]/, ce = /^[gimsuy]/, le = /^[a-zA-Z_\x80-\uD7FF\uE000-\uFFFF]/, ue = /^[\uD800-\uDBFF]/, de = /^[\uDC00-\uDFFF]/, b = /^[0-9]/, et = /^[1-9]/, tt = /^[eE]/, x = /^["\\]/, nt = /^['\\]/, rt = /^[ -\uD7FF\uE000-\uFFFF]/, S = /^[dD]/, it = /^[89abAB]/, at = /^[c-fC-F]/, ot = /^[0-9a-fA-F]/, st = /^[ \t\n\r]/, C = B([",", "]"], !1, !1, !1), ct = z("length", !1), w = z("count", !1), lt = z("match", !1), ut = z("search", !1), dt = z("value", !1), T = B(["+", "-"], !1, !1, !1), E = B(["*", "/"], !1, !1, !1), rn = V("string"), an = B([
		["a", "z"],
		["A", "Z"],
		"_"
	], !1, !1, !1), on = B([["", "￿"], "_"], !1, !1, !1), sn = B([
		["a", "z"],
		["A", "Z"],
		["0", "9"],
		"_"
	], !1, !1, !1), cn = z("-", !1), ln = B([
		["0", "9"],
		"@",
		"$",
		"-"
	], !1, !1, !1), un = z("$", !1), dn = z("@", !1), er = z("..", !1), tr = z(".", !1), nr = z("*", !1), rr = z("&&", !1), ir = z("||", !1), ar = z("!", !1), or = z("==", !1), sr = z("!=", !1), cr = z(">=", !1), lr = z(">", !1), ur = z("<=", !1), dr = z("<", !1), ei = z("=~", !1), ti = z("in", !1), ni = z("nin", !1), D = z("subsetof", !1), ri = z("anyof", !1), ii = z("noneof", !1), ai = z("sizeof", !1), oi = z("size", !1), si = z("empty", !1), ci = z("true", !1), li = z("false", !1), ui = z("null", !1), di = z("{", !1), ea = z("}", !1), ta = z("[", !1), na = z("]", !1), ra = z(":", !1), ia = z(",", !1), aa = z("(", !1), oa = z(")", !1), sa = z("?", !1), ca = V("regex"), la = z("/", !1), ua = B(["/", "\\"], !0, !1, !1), da = z("\\", !1), eo = { type: "any" }, to = B([
		"g",
		"i",
		"m",
		"s",
		"u",
		"y"
	], !1, !1, !1), no = B([
		["a", "z"],
		["A", "Z"],
		"_",
		["", "퟿"],
		["", "￿"]
	], !1, !1, !1), ro = B([["\ud800", "\udbff"]], !1, !1, !1), io = B([["\udc00", "\udfff"]], !1, !1, !1), O = B([["0", "9"]], !1, !1, !1), ao = V("number"), oo = z("0", !1), so = B([["1", "9"]], !1, !1, !1), co = V("integer"), lo = B(["e", "E"], !1, !1, !1), uo = z("\"", !1), es = z("'", !1), ts = B(["\"", "\\"], !1, !1, !1), ns = B(["'", "\\"], !1, !1, !1), rs = B([[" ", "퟿"], ["", "￿"]], !1, !1, !1), is = z("b", !1), as = z("f", !1), os = z("n", !1), ss = z("r", !1), cs = z("t", !1), ls = z("u", !1), us = B(["d", "D"], !1, !1, !1), ds = B([
		"8",
		"9",
		"a",
		"b",
		"A",
		"B"
	], !1, !1, !1), ec = z("\\u", !1), tc = B([["c", "f"], ["C", "F"]], !1, !1, !1), nc = B([
		["0", "9"],
		["a", "f"],
		["A", "F"]
	], !1, !1, !1), k = B([
		" ",
		"	",
		"\n",
		"\r"
	], !1, !1, !1);
	function A(e) {
		return "/" + e.map((e) => Array.isArray(e) ? e.join("") : e).join("") + "/";
	}
	function rc(e) {
		return e.join("");
	}
	let j = t.peg$currPos | 0, M = j, N = [{
		line: 1,
		column: 1
	}], P = j, F = t.peg$maxFailExpected || [], I = t.peg$silentFails | 0, ic = /* @__PURE__ */ new Map(), ac;
	if (t.startRule) {
		if (!(t.startRule in i)) throw Error("Can't start parsing from rule \"" + t.startRule + "\".");
		a = i[t.startRule];
	}
	function L() {
		return e.substring(M, j);
	}
	function R(e, t) {
		throw t = t === void 0 ? H(M, j) : t, function(e, t) {
			return new nn(e, null, null, t);
		}(e, t);
	}
	function oc(t = j) {
		let n = e.codePointAt(t);
		return n === void 0 ? "" : String.fromCodePoint(n);
	}
	function z(e, t) {
		return {
			type: "literal",
			text: e,
			ignoreCase: t
		};
	}
	function B(e, t, n, r) {
		return {
			type: "class",
			parts: e,
			inverted: t,
			ignoreCase: n,
			unicode: r
		};
	}
	function V(e) {
		return {
			type: "other",
			description: e
		};
	}
	function sc(t) {
		let n = N[t], r;
		if (n) return n;
		if (t >= N.length) r = N.length - 1;
		else for (r = t; !N[--r];);
		for (n = N[r], n = {
			line: n.line,
			column: n.column
		}; r < t;) e.charCodeAt(r) === 10 ? (n.line++, n.column = 1) : n.column++, r++;
		return N[t] = n, n;
	}
	function H(e, t, n) {
		let i = sc(e), a = sc(t), o = {
			source: r,
			start: {
				offset: e,
				line: i.line,
				column: i.column
			},
			end: {
				offset: t,
				line: a.line,
				column: a.column
			}
		};
		return n && r && typeof r.offset == "function" && (o.start = r.offset(o.start), o.end = r.offset(o.end)), o;
	}
	function U(e) {
		j < P || (j > P && (P = j, F = []), F.push(e));
	}
	function cc() {
		let t, r;
		return t = j, ru() === n ? (j = t, t = n) : (r = lc(), function() {
			let t, r;
			return t = j, I++, e.length > j ? (r = e.charAt(j), j++) : (r = n, I === 0 && U(eo)), I--, r === n ? t = void 0 : (j = t, t = n), t;
		}() === n ? (j = t, t = n) : (M = t, t = function(e) {
			return {
				type: "root",
				next: en(e)
			};
		}(r))), t;
	}
	function lc() {
		let e, t, r, i, a;
		for (e = j, t = [], r = j, i = Y(), (a = uc()) === n ? (j = r, r = n) : r = i = [i, a]; r !== n;) t.push(r), r = j, i = Y(), (a = uc()) === n ? (j = r, r = n) : r = i = [i, a];
		return M = e, e = t = t.map((e) => e[1]);
	}
	function uc() {
		let t;
		return (t = function() {
			let t, r;
			return t = j, function() {
				let t;
				return e.substr(j, 2) === ".." ? (t = "..", j += 2) : (t = n, I === 0 && U(er)), t;
			}() === n || (r = function() {
				let e, t;
				return e = j, (t = iu()) !== n && (M = e, t = { type: "wildcard" }), (e = t) === n && (e = j, (t = nu()) !== n && (M = e, t = function(e) {
					return {
						type: "identifier",
						value: e
					};
				}(t)), (e = t) === n && (e = j, (t = dc()) !== n && (M = e, t = t), e = t)), e;
			}()) === n ? (j = t, t = n) : (M = t, t = function(e) {
				return {
					type: "dotdot",
					value: e
				};
			}(r)), t;
		}()) === n && (t = function() {
			let t, r, i;
			return t = j, (r = function() {
				let t;
				return e.charCodeAt(j) === 46 ? (t = ".", j++) : (t = n, I === 0 && U(tr)), t;
			}()) === n || (i = function() {
				let e, t;
				return e = j, (t = iu()) !== n && (M = e, t = { type: "wildcard" }), (e = t) === n && (e = j, (t = nu()) !== n && (M = e, t = function(e) {
					return {
						type: "identifier",
						value: e
					};
				}(t)), e = t), e;
			}()) === n ? (j = t, t = n) : (M = t, t = function(e) {
				return {
					type: "dot",
					value: e
				};
			}(i)), t === n && (t = j, (r = dc()) !== n && (M = t, r = r), t = r), t;
		}()), t;
	}
	function dc() {
		let e, t;
		return e = j, du() === n ? (j = e, e = n) : (Y(), (t = function() {
			let e, t, r, i, a, o, s, c;
			if (e = j, (t = ll()) !== n) {
				for (r = [], i = j, a = Y(), (o = nd()) === n ? (j = i, i = n) : (s = Y(), (c = ll()) === n ? (j = i, i = n) : i = a = [
					a,
					o,
					s,
					c
				]); i !== n;) r.push(i), i = j, a = Y(), (o = nd()) === n ? (j = i, i = n) : (s = Y(), (c = ll()) === n ? (j = i, i = n) : i = a = [
					a,
					o,
					s,
					c
				]);
				M = e, e = function(e, t) {
					return t.length > 0 ? {
						type: "bracketExpression",
						value: {
							type: "unions",
							values: [e, ...t.map((e) => e[3])]
						}
					} : {
						type: e.type === "numericLiteral" || e.type === "stringLiteral" || e.type === "identifier" ? "bracketMember" : "bracketExpression",
						value: e
					};
				}(t, r);
			} else j = e, e = n;
			return e;
		}()) === n ? (j = e, e = n) : (Y(), ed() === n ? (j = e, e = n) : (M = e, e = t))), e;
	}
	function el() {
		let e, t, r, i, a, o, s, c, l = j * 91 + 10, u = ic.get(l);
		if (u) return j = u.nextPos, u.result;
		if (e = j, (t = tl()) !== n) {
			for (r = [], i = j, a = Y(), (o = ou()) === n ? (j = i, i = n) : (s = Y(), (c = tl()) === n ? (j = i, i = n) : i = a = [
				a,
				o,
				s,
				c
			]); i !== n;) r.push(i), i = j, a = Y(), (o = ou()) === n ? (j = i, i = n) : (s = Y(), (c = tl()) === n ? (j = i, i = n) : i = a = [
				a,
				o,
				s,
				c
			]);
			M = e, e = function(e, t) {
				return tn(e, t, (e, t) => ({
					type: "logicalExpression",
					operator: "or",
					left: e,
					right: t[3]
				}));
			}(t, r);
		} else j = e, e = n;
		return ic.set(l, {
			nextPos: j,
			result: e
		}), e;
	}
	function tl() {
		let e, t, r, i, a, o, s, c;
		if (e = j, (t = nl()) !== n) {
			for (r = [], i = j, a = Y(), (o = au()) === n ? (j = i, i = n) : (s = Y(), (c = nl()) === n ? (j = i, i = n) : i = a = [
				a,
				o,
				s,
				c
			]); i !== n;) r.push(i), i = j, a = Y(), (o = au()) === n ? (j = i, i = n) : (s = Y(), (c = nl()) === n ? (j = i, i = n) : i = a = [
				a,
				o,
				s,
				c
			]);
			M = e, e = function(e, t) {
				return tn(e, t, (e, t) => ({
					type: "logicalExpression",
					operator: "and",
					left: e,
					right: t[3]
				}));
			}(t, r);
		} else j = e, e = n;
		return e;
	}
	function nl() {
		let t, r, i;
		return t = j, su() === n ? (j = t, t = n) : (Y(), (r = rd()) === n ? (j = t, t = n) : (Y(), (i = el()) === n ? (j = t, t = n) : (Y(), id() === n ? (j = t, t = n) : (M = t, t = function(e) {
			return {
				type: "notExpression",
				value: e
			};
		}(i))))), t === n && (t = j, su() === n ? (j = t, t = n) : (Y(), (r = W()) === n ? (j = t, t = n) : (M = t, t = function(e) {
			return {
				type: "notExpression",
				value: e
			};
		}(r))), t === n && (t = function() {
			let t, r, i, a, o;
			return t = j, (r = al()) === n ? (j = t, t = n) : (i = j, a = Y(), (o = function() {
				let t, r, i;
				return t = j, (r = function() {
					let t, r;
					return t = j, (r = function() {
						let t;
						return e.substr(j, 2) === "==" ? (t = "==", j += 2) : (t = n, I === 0 && U(or)), t;
					}()) !== n && (M = t, r = "eq"), (t = r) === n && (t = j, (r = function() {
						let t;
						return e.substr(j, 2) === "!=" ? (t = "!=", j += 2) : (t = n, I === 0 && U(sr)), t;
					}()) !== n && (M = t, r = "ne"), (t = r) === n && (t = j, (r = function() {
						let t;
						return e.substr(j, 2) === "<=" ? (t = "<=", j += 2) : (t = n, I === 0 && U(ur)), t;
					}()) !== n && (M = t, r = "le"), (t = r) === n && (t = j, (r = function() {
						let t;
						return e.charCodeAt(j) === 60 ? (t = "<", j++) : (t = n, I === 0 && U(dr)), t;
					}()) !== n && (M = t, r = "lt"), (t = r) === n && (t = j, (r = function() {
						let t;
						return e.substr(j, 2) === ">=" ? (t = ">=", j += 2) : (t = n, I === 0 && U(cr)), t;
					}()) !== n && (M = t, r = "ge"), (t = r) === n && (t = j, (r = function() {
						let t;
						return e.charCodeAt(j) === 62 ? (t = ">", j++) : (t = n, I === 0 && U(lr)), t;
					}()) !== n && (M = t, r = "gt"), (t = r) === n && (t = j, (r = function() {
						let t, r, i, a;
						return t = j, e.substr(j, 2) === "in" ? (r = "in", j += 2) : (r = n, I === 0 && U(ti)), r === n ? (j = t, t = n) : (i = j, I++, a = J(), I--, a === n ? i = void 0 : (j = i, i = n), i === n ? (j = t, t = n) : t = r = [r, i]), t;
					}()) !== n && (M = t, r = "in"), (t = r) === n && (t = j, (r = function() {
						let t, r, i, a;
						return t = j, e.substr(j, 3) === "nin" ? (r = "nin", j += 3) : (r = n, I === 0 && U(ni)), r === n ? (j = t, t = n) : (i = j, I++, a = J(), I--, a === n ? i = void 0 : (j = i, i = n), i === n ? (j = t, t = n) : t = r = [r, i]), t;
					}()) !== n && (M = t, r = "nin"), (t = r) === n && (t = j, (r = function() {
						let t, r, i, a;
						return t = j, e.substr(j, 8) === d ? (r = d, j += 8) : (r = n, I === 0 && U(D)), r === n ? (j = t, t = n) : (i = j, I++, a = J(), I--, a === n ? i = void 0 : (j = i, i = n), i === n ? (j = t, t = n) : t = r = [r, i]), t;
					}()) !== n && (M = t, r = "subsetof"), (t = r) === n && (t = j, (r = function() {
						let t, r, i, a;
						return t = j, e.substr(j, 5) === f ? (r = f, j += 5) : (r = n, I === 0 && U(ri)), r === n ? (j = t, t = n) : (i = j, I++, a = J(), I--, a === n ? i = void 0 : (j = i, i = n), i === n ? (j = t, t = n) : t = r = [r, i]), t;
					}()) !== n && (M = t, r = "anyof"), (t = r) === n && (t = j, (r = function() {
						let t, r, i, a;
						return t = j, e.substr(j, 6) === p ? (r = p, j += 6) : (r = n, I === 0 && U(ii)), r === n ? (j = t, t = n) : (i = j, I++, a = J(), I--, a === n ? i = void 0 : (j = i, i = n), i === n ? (j = t, t = n) : t = r = [r, i]), t;
					}()) !== n && (M = t, r = "noneof"), (t = r) === n && (t = j, (r = function() {
						let t, r, i, a;
						return t = j, e.substr(j, 6) === m ? (r = m, j += 6) : (r = n, I === 0 && U(ai)), r === n ? (j = t, t = n) : (i = j, I++, a = J(), I--, a === n ? i = void 0 : (j = i, i = n), i === n ? (j = t, t = n) : t = r = [r, i]), t;
					}()) !== n && (M = t, r = "sizeof"), (t = r) === n && (t = j, (r = function() {
						let t, r, i, a;
						return t = j, e.substr(j, 4) === ee ? (r = ee, j += 4) : (r = n, I === 0 && U(oi)), r === n ? (j = t, t = n) : (i = j, I++, a = J(), I--, a === n ? i = void 0 : (j = i, i = n), i === n ? (j = t, t = n) : t = r = [r, i]), t;
					}()) !== n && (M = t, r = "size"), t = r)))))))))))), t;
				}()) === n ? (j = t, t = n) : (Y(), (i = al()) === n ? (j = t, t = n) : (M = t, t = function(e, t) {
					return {
						operator: e,
						right: t
					};
				}(r, i))), t === n && (t = j, (r = function() {
					let t;
					return e.substr(j, 2) === "=~" ? (t = "=~", j += 2) : (t = n, I === 0 && U(ei)), t;
				}()) === n ? (j = t, t = n) : (Y(), (i = function() {
					let t, r, i;
					return t = j, (r = function() {
						let t, r, i, a, o, s;
						if (I++, t = j, e.charCodeAt(j) === 47 ? (r = "/", j++) : (r = n, I === 0 && U(la)), r !== n) {
							for (i = [], a = e.charAt(j), se.test(a) ? j++ : (a = n, I === 0 && U(ua)), a === n && (a = j, e.charCodeAt(j) === 92 ? (o = "\\", j++) : (o = n, I === 0 && U(da)), o === n ? (j = a, a = n) : (e.length > j ? (s = e.charAt(j), j++) : (s = n, I === 0 && U(eo)), s === n ? (j = a, a = n) : a = o = [o, s])); a !== n;) i.push(a), a = e.charAt(j), se.test(a) ? j++ : (a = n, I === 0 && U(ua)), a === n && (a = j, e.charCodeAt(j) === 92 ? (o = "\\", j++) : (o = n, I === 0 && U(da)), o === n ? (j = a, a = n) : (e.length > j ? (s = e.charAt(j), j++) : (s = n, I === 0 && U(eo)), s === n ? (j = a, a = n) : a = o = [o, s]));
							e.charCodeAt(j) === 47 ? (a = "/", j++) : (a = n, I === 0 && U(la)), a === n ? (j = t, t = n) : (M = t, t = A(i));
						} else j = t, t = n;
						return I--, t === n && (r = n, I === 0 && U(ca)), t;
					}()) === n ? (j = t, t = n) : (i = function() {
						let t, r, i;
						for (t = j, r = [], i = e.charAt(j), ce.test(i) ? j++ : (i = n, I === 0 && U(to)); i !== n;) r.push(i), i = e.charAt(j), ce.test(i) ? j++ : (i = n, I === 0 && U(to));
						return M = t, t = r = rc(r);
					}(), M = t, t = function(e, t) {
						return {
							type: "value",
							subtype: "regex",
							value: e,
							opts: t || ""
						};
					}(r, i)), t;
				}()) === n ? (j = t, t = n) : (M = t, t = function(e) {
					return {
						operator: "reg",
						right: e
					};
				}(i))), t === n && (t = j, (r = function() {
					let t, r, i, a;
					return t = j, e.substr(j, 5) === h ? (r = h, j += 5) : (r = n, I === 0 && U(si)), r === n ? (j = t, t = n) : (i = j, I++, a = J(), I--, a === n ? i = void 0 : (j = i, i = n), i === n ? (j = t, t = n) : t = r = [r, i]), t;
				}()) !== n && (M = t, r = { operator: "empty" }), t = r)), t;
			}()) === n ? (j = i, i = n) : i = a = [a, o], i === n && (i = null), M = j, a = function(e, t) {
				return t !== null || e.type === "root" || e.type === "current" || e.type === "functionCall" || e.type === "value" && (e.subtype === "boolean" || e.subtype === "null");
			}(r, i), (a = a ? void 0 : n) === n ? (j = t, t = n) : (M = t, t = function(e, t) {
				if (t === null) return e;
				let n = t[1];
				return n.operator === "reg" ? {
					type: "comparator",
					operator: "reg",
					left: e,
					right: n.right
				} : n.operator === "empty" ? {
					type: "comparator",
					operator: "empty",
					left: e,
					right: null
				} : {
					type: "comparator",
					operator: n.operator,
					left: e,
					right: n.right
				};
			}(r, i))), t === n && (t = W()), t;
		}())), t;
	}
	function W() {
		let e, t, r;
		return e = j, (t = rd()) === n ? (j = e, e = n) : (Y(), (r = el()) === n ? (j = e, e = n) : (Y(), id() === n ? (j = e, e = n) : (M = e, e = function(e) {
			return {
				type: "groupExpression",
				value: e
			};
		}(r)))), e === n && (e = rl()) === n && (e = cl()) === n && (e = j, (t = cu()) !== n && (M = e, t = {
			type: "value",
			value: !0,
			subtype: "boolean"
		}), (e = t) === n && (e = j, (t = lu()) !== n && (M = e, t = {
			type: "value",
			value: !1,
			subtype: "boolean"
		}), (e = t) === n && (e = j, (t = uu()) !== n && (M = e, t = {
			type: "value",
			value: null,
			subtype: "null"
		}), e = t))), e;
	}
	function rl() {
		let t, r, i;
		return t = j, (r = function() {
			let t, r;
			return t = j, e.substr(j, 6) === o ? (r = o, j += 6) : (r = n, I === 0 && U(ct)), r !== n && (M = t, r = "length"), (t = r) === n && (t = j, e.substr(j, 5) === s ? (r = s, j += 5) : (r = n, I === 0 && U(w)), r !== n && (M = t, r = "count"), (t = r) === n && (t = j, e.substr(j, 5) === c ? (r = c, j += 5) : (r = n, I === 0 && U(lt)), r !== n && (M = t, r = "match"), (t = r) === n && (t = j, e.substr(j, 6) === l ? (r = l, j += 6) : (r = n, I === 0 && U(ut)), r !== n && (M = t, r = "search"), (t = r) === n && (t = j, e.substr(j, 5) === u ? (r = u, j += 5) : (r = n, I === 0 && U(dt)), r !== n && (M = t, r = "value"), t = r)))), t;
		}()) === n || rd() === n ? (j = t, t = n) : (Y(), (i = function() {
			let e, t, r, i, a, o, s, c;
			if (e = j, (t = il()) !== n) {
				for (r = [], i = j, a = Y(), (o = nd()) === n ? (j = i, i = n) : (s = Y(), (c = il()) === n ? (j = i, i = n) : i = a = [
					a,
					o,
					s,
					c
				]); i !== n;) r.push(i), i = j, a = Y(), (o = nd()) === n ? (j = i, i = n) : (s = Y(), (c = il()) === n ? (j = i, i = n) : i = a = [
					a,
					o,
					s,
					c
				]);
				M = e, e = function(e, t) {
					return [e, ...t.map((e) => e[3])];
				}(t, r);
			} else j = e, e = n;
			return e;
		}()) === n && (i = null), Y(), id() === n ? (j = t, t = n) : (M = t, t = function(e, t) {
			return {
				type: "functionCall",
				name: e,
				args: t || []
			};
		}(r, i))), t;
	}
	function il() {
		let e;
		return (e = al()) === n && (e = dl()), e;
	}
	function al() {
		let t, r, i, a, o, s, c, l, u = j * 91 + 21, d = ic.get(u);
		if (d) return j = d.nextPos, d.result;
		if (t = j, (r = ol()) !== n) {
			for (i = [], a = j, o = Y(), s = e.charAt(j), v.test(s) ? j++ : (s = n, I === 0 && U(T)), s === n ? (j = a, a = n) : (c = Y(), (l = ol()) === n ? (j = a, a = n) : a = o = [
				o,
				s,
				c,
				l
			]); a !== n;) i.push(a), a = j, o = Y(), s = e.charAt(j), v.test(s) ? j++ : (s = n, I === 0 && U(T)), s === n ? (j = a, a = n) : (c = Y(), (l = ol()) === n ? (j = a, a = n) : a = o = [
				o,
				s,
				c,
				l
			]);
			M = t, t = function(e, t) {
				return t.length === 0 ? e : tn(e, t, (e, t) => ({
					type: "operation",
					operator: t[1] === "+" ? "plus" : "minus",
					left: e,
					right: t[3]
				}));
			}(r, i);
		} else j = t, t = n;
		return ic.set(u, {
			nextPos: j,
			result: t
		}), t;
	}
	function ol() {
		let t, r, i, a, o, s, c, l;
		if (t = j, (r = sl()) !== n) {
			for (i = [], a = j, o = Y(), s = e.charAt(j), y.test(s) ? j++ : (s = n, I === 0 && U(E)), s === n ? (j = a, a = n) : (c = Y(), (l = sl()) === n ? (j = a, a = n) : a = o = [
				o,
				s,
				c,
				l
			]); a !== n;) i.push(a), a = j, o = Y(), s = e.charAt(j), y.test(s) ? j++ : (s = n, I === 0 && U(E)), s === n ? (j = a, a = n) : (c = Y(), (l = sl()) === n ? (j = a, a = n) : a = o = [
				o,
				s,
				c,
				l
			]);
			M = t, t = function(e, t) {
				return t.length === 0 ? e : tn(e, t, (e, t) => ({
					type: "operation",
					operator: t[1] === "*" ? "multi" : "div",
					left: e,
					right: t[3]
				}));
			}(r, i);
		} else j = t, t = n;
		return t;
	}
	function sl() {
		let e, t;
		return e = j, rd() === n ? (j = e, e = n) : (Y(), (t = al()) === n ? (j = e, e = n) : (Y(), id() === n ? (j = e, e = n) : (M = e, e = function(e) {
			return {
				type: "groupOperation",
				value: e
			};
		}(t)))), e === n && (e = rl()) === n && (e = ul()) === n && (e = cl()), e;
	}
	function cl() {
		let t, r;
		return t = j, ru() === n || (r = lc()) === n ? (j = t, t = n) : (M = t, t = function(e) {
			return {
				type: "root",
				next: en(e)
			};
		}(r)), t === n && (t = j, function() {
			let t;
			return e.charCodeAt(j) === 64 ? (t = "@", j++) : (t = n, I === 0 && U(dn)), t;
		}() === n || (r = lc()) === n ? (j = t, t = n) : (M = t, t = function(e) {
			return {
				type: "current",
				next: en(e)
			};
		}(r))), t;
	}
	function ll() {
		let t, r;
		return (t = function() {
			let t, r, i, a, o, s, c;
			return t = j, ad() === n ? (j = t, t = n) : (Y(), (r = rd()) === n ? (j = t, t = n) : (Y(), (i = el()) === n ? (j = t, t = n) : (Y(), id() === n ? (j = t, t = n) : (a = j, I++, o = j, s = Y(), c = e.charAt(j), ne.test(c) ? j++ : (c = n, I === 0 && U(C)), c === n ? (j = o, o = n) : o = s = [s, c], I--, o === n ? a = n : (j = a, a = void 0), a === n ? (j = t, t = n) : (M = t, t = function(e) {
				return {
					type: "filterExpression",
					value: e
				};
			}(i)))))), t === n && (t = j, ad() === n ? (j = t, t = n) : (Y(), (r = el()) === n ? (j = t, t = n) : (M = t, t = function(e) {
				return {
					type: "filterExpression",
					value: e
				};
			}(r)))), t;
		}()) === n && (t = function() {
			let e, t, r, i, a, o, s, c, l;
			return t = e = j, (r = cd()) === n ? (j = t, t = n) : (i = Y(), t = r = [r, i]), t === n && (t = null), (r = td()) === n ? (j = e, e = n) : (i = Y(), a = j, (o = cd()) === n ? (j = a, a = n) : (s = Y(), a = o = [o, s]), a === n && (a = null), o = j, (s = td()) === n ? (j = o, o = n) : (c = Y(), (l = cd()) === n && (l = null), o = s = [
				s,
				c,
				l
			]), o === n && (o = null), M = e, e = function(e, t, n) {
				return {
					type: "slices",
					start: e === null ? null : e[0],
					end: t === null ? null : t[0],
					step: n ? n[2] === null ? null : n[2] : null
				};
			}(t, a, o)), e;
		}()) === n && (t = j, (r = iu()) !== n && (M = t, r = { type: "wildcard" }), (t = r) === n && (t = j, (r = cd()) !== n && (M = t, r = function(e) {
			return {
				type: "numericLiteral",
				value: e
			};
		}(r)), (t = r) === n && (t = j, (r = ld()) !== n && (M = t, r = function(e) {
			return {
				type: "stringLiteral",
				value: ef(e)
			};
		}(r)), (t = r) === n && (t = j, (r = function() {
			let t, r, i, a, o, s;
			if (i = r = t = j, a = e.charAt(j), re.test(a) ? j++ : (a = n, I === 0 && U(an)), a !== n) {
				for (o = [], s = tu(); s !== n;) o.push(s), s = tu();
				i = a = [a, o];
			} else j = i, i = n;
			if ((r = i === n ? i : e.substring(r, j)) !== n && (M = t, r = function(e) {
				return ef(e);
			}(r)), (t = r) === n) {
				if (r = t = j, i = [], a = e.charAt(j), ie.test(a) ? j++ : (a = n, I === 0 && U(on)), a !== n) for (; a !== n;) i.push(a), a = e.charAt(j), ie.test(a) ? j++ : (a = n, I === 0 && U(on));
				else i = n;
				(r = i === n ? i : e.substring(r, j)) !== n && (M = t, r = function(e) {
					return ef(e);
				}(r)), (t = r) === n && (t = j, (r = cu()) !== n && (M = t, r = "true"), (t = r) === n && (t = j, (r = lu()) !== n && (M = t, r = "false"), (t = r) === n && (t = j, (r = uu()) !== n && (M = t, r = "null"), t = r)));
			}
			return t;
		}()) !== n && (M = t, r = function(e) {
			return {
				type: "identifier",
				value: e
			};
		}(r)), t = r)))), t;
	}
	function ul() {
		let t, r;
		return t = j, (r = dl()) !== n && (M = t, r = function(e) {
			return {
				type: "value",
				subtype: "string",
				value: e
			};
		}(r)), (t = r) === n && (t = j, (r = function() {
			let t, r, i, a, o, s;
			if (I++, t = j, e.charCodeAt(j) === 45 ? (r = "-", j++) : (r = n, I === 0 && U(cn)), r === n && (r = null), function() {
				let t, r, i, a;
				if (e.charCodeAt(j) === 48 ? (t = "0", j++) : (t = n, I === 0 && U(oo)), t === n) {
					if (t = j, r = e.charAt(j), et.test(r) ? j++ : (r = n, I === 0 && U(so)), r !== n) {
						for (i = [], a = e.charAt(j), b.test(a) ? j++ : (a = n, I === 0 && U(O)); a !== n;) i.push(a), a = e.charAt(j), b.test(a) ? j++ : (a = n, I === 0 && U(O));
						t = r = [r, i];
					} else j = t, t = n;
				}
				return t;
			}() !== n) {
				if (i = j, e.charCodeAt(j) === 46 ? (a = ".", j++) : (a = n, I === 0 && U(tr)), a !== n) {
					if (o = [], s = e.charAt(j), b.test(s) ? j++ : (s = n, I === 0 && U(O)), s !== n) for (; s !== n;) o.push(s), s = e.charAt(j), b.test(s) ? j++ : (s = n, I === 0 && U(O));
					else o = n;
					o === n ? (j = i, i = n) : i = a = [a, o];
				} else j = i, i = n;
				i === n && (i = null), (a = function() {
					let t, r, i, a, o;
					if (t = j, r = e.charAt(j), tt.test(r) ? j++ : (r = n, I === 0 && U(lo)), r !== n) {
						if (i = e.charAt(j), v.test(i) ? j++ : (i = n, I === 0 && U(T)), i === n && (i = null), a = [], o = e.charAt(j), b.test(o) ? j++ : (o = n, I === 0 && U(O)), o !== n) for (; o !== n;) a.push(o), o = e.charAt(j), b.test(o) ? j++ : (o = n, I === 0 && U(O));
						else a = n;
						a === n ? (j = t, t = n) : t = r = [
							r,
							i,
							a
						];
					} else j = t, t = n;
					return t;
				}()) === n && (a = null), M = t, t = function(e, t) {
					let n = parseFloat(L());
					return !e && !t && (n < -0x1fffffffffffff || n > 0x1fffffffffffff) && R("Integer out of I-JSON range [-(2^53)+1, (2^53)-1]"), n;
				}(i, a);
			} else j = t, t = n;
			return I--, t === n && (r = n, I === 0 && U(ao)), t;
		}()) !== n && (M = t, r = function(e) {
			return {
				type: "value",
				subtype: "number",
				value: e
			};
		}(r)), (t = r) === n && (t = function() {
			let t, r;
			return t = j, function() {
				let t;
				return e.charCodeAt(j) === 123 ? (t = "{", j++) : (t = n, I === 0 && U(di)), t;
			}() === n ? (j = t, t = n) : (Y(), (r = function() {
				let e, t, r, i, a, o, s, c;
				if (e = j, (t = eu()) !== n) {
					for (r = [], i = j, a = Y(), (o = nd()) === n ? (j = i, i = n) : (s = Y(), (c = eu()) === n ? (j = i, i = n) : i = a = [
						a,
						o,
						s,
						c
					]); i !== n;) r.push(i), i = j, a = Y(), (o = nd()) === n ? (j = i, i = n) : (s = Y(), (c = eu()) === n ? (j = i, i = n) : i = a = [
						a,
						o,
						s,
						c
					]);
					M = e, e = function(e, t) {
						return [e, ...t.map((e) => e[3])];
					}(t, r);
				} else j = e, e = n;
				return e;
			}()) === n && (r = null), Y(), function() {
				let t;
				return e.charCodeAt(j) === 125 ? (t = "}", j++) : (t = n, I === 0 && U(ea)), t;
			}() === n ? (j = t, t = n) : (M = t, t = function(e) {
				for (let [t] of e || []) ef(t);
				return {
					type: "value",
					subtype: "object",
					value: Object.fromEntries(e || [])
				};
			}(r))), t;
		}()) === n && (t = function() {
			let e, t;
			return e = j, du() === n ? (j = e, e = n) : (Y(), (t = function() {
				let e, t, r, i, a, o, s, c;
				if (e = j, (t = ul()) !== n) {
					for (r = [], i = j, a = Y(), (o = nd()) === n ? (j = i, i = n) : (s = Y(), (c = ul()) === n ? (j = i, i = n) : i = a = [
						a,
						o,
						s,
						c
					]); i !== n;) r.push(i), i = j, a = Y(), (o = nd()) === n ? (j = i, i = n) : (s = Y(), (c = ul()) === n ? (j = i, i = n) : i = a = [
						a,
						o,
						s,
						c
					]);
					M = e, e = function(e, t) {
						return [e.value, ...t.map((e) => e[3].value)];
					}(t, r);
				} else j = e, e = n;
				return e;
			}()) === n && (t = null), Y(), ed() === n ? (j = e, e = n) : (M = e, e = function(e) {
				return {
					type: "value",
					subtype: "array",
					value: e || []
				};
			}(t))), e;
		}()) === n && (t = j, (r = cu()) !== n && (M = t, r = {
			type: "value",
			value: !0,
			subtype: "boolean"
		}), (t = r) === n && (t = j, (r = lu()) !== n && (M = t, r = {
			type: "value",
			value: !1,
			subtype: "boolean"
		}), (t = r) === n && (t = j, (r = uu()) !== n && (M = t, r = {
			type: "value",
			value: null,
			subtype: "null"
		}), t = r)))), t;
	}
	function dl() {
		let e, t;
		return I++, e = j, (t = ld()) !== n && (M = e, t = t), e = t, I--, e === n && (t = n, I === 0 && U(rn)), e;
	}
	function eu() {
		let e, t, r;
		return e = j, (t = ld()) === n ? (j = e, e = n) : (Y(), td() === n ? (j = e, e = n) : (Y(), (r = ul()) === n ? (j = e, e = n) : (M = e, e = function(e, t) {
			return [e, t.value];
		}(t, r)))), e;
	}
	function tu() {
		let t, r, i, a;
		return t = e.charAt(j), ae.test(t) ? j++ : (t = n, I === 0 && U(sn)), t === n && (t = j, e.charCodeAt(j) === 45 ? (r = "-", j++) : (r = n, I === 0 && U(cn)), r === n ? (j = t, t = n) : (i = j, I++, a = e.charAt(j), oe.test(a) ? j++ : (a = n, I === 0 && U(ln)), I--, a === n ? i = void 0 : (j = i, i = n), i === n ? (j = t, t = n) : t = r = [r, i])), t;
	}
	function nu() {
		let t, r;
		return t = j, (r = function() {
			let t, r, i, a, o;
			if (r = t = j, (i = od()) !== n) {
				for (a = [], o = sd(); o !== n;) a.push(o), o = sd();
				r = i = [i, a];
			} else j = r, r = n;
			return t = r === n ? r : e.substring(t, j);
		}()) !== n && (M = t, r = function(e) {
			return ef(e);
		}(r)), (t = r) === n && (t = j, (r = cu()) !== n && (M = t, r = "true"), (t = r) === n && (t = j, (r = lu()) !== n && (M = t, r = "false"), (t = r) === n && (t = j, (r = uu()) !== n && (M = t, r = "null"), t = r))), t;
	}
	function ru() {
		let t;
		return e.charCodeAt(j) === 36 ? (t = "$", j++) : (t = n, I === 0 && U(un)), t;
	}
	function iu() {
		let t;
		return e.charCodeAt(j) === 42 ? (t = "*", j++) : (t = n, I === 0 && U(nr)), t;
	}
	function au() {
		let t;
		return e.substr(j, 2) === "&&" ? (t = "&&", j += 2) : (t = n, I === 0 && U(rr)), t;
	}
	function ou() {
		let t;
		return e.substr(j, 2) === "||" ? (t = "||", j += 2) : (t = n, I === 0 && U(ir)), t;
	}
	function su() {
		let t;
		return e.charCodeAt(j) === 33 ? (t = "!", j++) : (t = n, I === 0 && U(ar)), t;
	}
	function cu() {
		let t, r, i, a;
		return t = j, e.substr(j, 4) === g ? (r = g, j += 4) : (r = n, I === 0 && U(ci)), r === n ? (j = t, t = n) : (i = j, I++, a = J(), I--, a === n ? i = void 0 : (j = i, i = n), i === n ? (j = t, t = n) : t = r = [r, i]), t;
	}
	function lu() {
		let t, r, i, a;
		return t = j, e.substr(j, 5) === te ? (r = te, j += 5) : (r = n, I === 0 && U(li)), r === n ? (j = t, t = n) : (i = j, I++, a = J(), I--, a === n ? i = void 0 : (j = i, i = n), i === n ? (j = t, t = n) : t = r = [r, i]), t;
	}
	function uu() {
		let t, r, i, a;
		return t = j, e.substr(j, 4) === _ ? (r = _, j += 4) : (r = n, I === 0 && U(ui)), r === n ? (j = t, t = n) : (i = j, I++, a = J(), I--, a === n ? i = void 0 : (j = i, i = n), i === n ? (j = t, t = n) : t = r = [r, i]), t;
	}
	function du() {
		let t;
		return e.charCodeAt(j) === 91 ? (t = "[", j++) : (t = n, I === 0 && U(ta)), t;
	}
	function ed() {
		let t;
		return e.charCodeAt(j) === 93 ? (t = "]", j++) : (t = n, I === 0 && U(na)), t;
	}
	function td() {
		let t;
		return e.charCodeAt(j) === 58 ? (t = ":", j++) : (t = n, I === 0 && U(ra)), t;
	}
	function nd() {
		let t;
		return e.charCodeAt(j) === 44 ? (t = ",", j++) : (t = n, I === 0 && U(ia)), t;
	}
	function rd() {
		let t;
		return e.charCodeAt(j) === 40 ? (t = "(", j++) : (t = n, I === 0 && U(aa)), t;
	}
	function id() {
		let t;
		return e.charCodeAt(j) === 41 ? (t = ")", j++) : (t = n, I === 0 && U(oa)), t;
	}
	function ad() {
		let t;
		return e.charCodeAt(j) === 63 ? (t = "?", j++) : (t = n, I === 0 && U(sa)), t;
	}
	function od() {
		let t, r, i;
		return t = e.charAt(j), le.test(t) ? j++ : (t = n, I === 0 && U(no)), t === n && (t = j, r = e.charAt(j), ue.test(r) ? j++ : (r = n, I === 0 && U(ro)), r === n ? (j = t, t = n) : (i = e.charAt(j), de.test(i) ? j++ : (i = n, I === 0 && U(io)), i === n ? (j = t, t = n) : t = r = [r, i])), t;
	}
	function sd() {
		let t;
		return (t = od()) === n && (t = e.charAt(j), b.test(t) ? j++ : (t = n, I === 0 && U(O))), t;
	}
	function cd() {
		let t, r, i, a, o, s;
		if (I++, t = j, e.charCodeAt(j) === 48 ? (r = "0", j++) : (r = n, I === 0 && U(oo)), r === n) {
			if (r = j, e.charCodeAt(j) === 45 ? (i = "-", j++) : (i = n, I === 0 && U(cn)), i === n && (i = null), a = e.charAt(j), et.test(a) ? j++ : (a = n, I === 0 && U(so)), a !== n) {
				for (o = [], s = e.charAt(j), b.test(s) ? j++ : (s = n, I === 0 && U(O)); s !== n;) o.push(s), s = e.charAt(j), b.test(s) ? j++ : (s = n, I === 0 && U(O));
				r = i = [
					i,
					a,
					o
				];
			} else j = r, r = n;
		}
		return r !== n && (M = t, r = function() {
			let e = parseInt(L(), 10);
			return (e < -0x1fffffffffffff || e > 0x1fffffffffffff) && R("Integer out of I-JSON range [-(2^53)+1, (2^53)-1]"), e;
		}()), t = r, I--, t === n && (r = n, I === 0 && U(co)), t;
	}
	function ld() {
		let t, r, i, a;
		if (I++, t = j, e.charCodeAt(j) === 34 ? (r = "\"", j++) : (r = n, I === 0 && U(uo)), r !== n) {
			for (i = [], a = ud(); a !== n;) i.push(a), a = ud();
			e.charCodeAt(j) === 34 ? (a = "\"", j++) : (a = n, I === 0 && U(uo)), a === n ? (j = t, t = n) : (M = t, t = i.join(""));
		} else j = t, t = n;
		if (t === n) {
			if (t = j, e.charCodeAt(j) === 39 ? (r = "'", j++) : (r = n, I === 0 && U(es)), r !== n) {
				for (i = [], a = dd(); a !== n;) i.push(a), a = dd();
				e.charCodeAt(j) === 39 ? (a = "'", j++) : (a = n, I === 0 && U(es)), a === n ? (j = t, t = n) : (M = t, t = i.join(""));
			} else j = t, t = n;
		}
		return I--, t === n && (r = n, I === 0 && U(rn)), t;
	}
	function ud() {
		let t, r, i;
		return r = t = j, I++, i = e.charAt(j), x.test(i) ? j++ : (i = n, I === 0 && U(ts)), I--, i === n ? r = void 0 : (j = r, r = n), r === n || (i = G()) === n ? (j = t, t = n) : (M = t, t = i), t === n && (t = j, e.charCodeAt(j) === 92 ? (r = "\\", j++) : (r = n, I === 0 && U(da)), r === n ? (j = t, t = n) : (e.charCodeAt(j) === 34 ? (i = "\"", j++) : (i = n, I === 0 && U(uo)), i === n ? (j = t, t = n) : (M = t, t = "\"")), t === n && (t = j, e.charCodeAt(j) === 92 ? (r = "\\", j++) : (r = n, I === 0 && U(da)), r === n || (i = K()) === n ? (j = t, t = n) : (M = t, t = i))), t;
	}
	function dd() {
		let t, r, i;
		return r = t = j, I++, i = e.charAt(j), nt.test(i) ? j++ : (i = n, I === 0 && U(ns)), I--, i === n ? r = void 0 : (j = r, r = n), r === n || (i = G()) === n ? (j = t, t = n) : (M = t, t = i), t === n && (t = j, e.charCodeAt(j) === 92 ? (r = "\\", j++) : (r = n, I === 0 && U(da)), r === n ? (j = t, t = n) : (e.charCodeAt(j) === 39 ? (i = "'", j++) : (i = n, I === 0 && U(es)), i === n ? (j = t, t = n) : (M = t, t = "'")), t === n && (t = j, e.charCodeAt(j) === 92 ? (r = "\\", j++) : (r = n, I === 0 && U(da)), r === n || (i = K()) === n ? (j = t, t = n) : (M = t, t = i))), t;
	}
	function G() {
		let t, r, i, a;
		return t = e.charAt(j), rt.test(t) ? j++ : (t = n, I === 0 && U(rs)), t === n && (r = t = j, i = e.charAt(j), ue.test(i) ? j++ : (i = n, I === 0 && U(ro)), i === n ? (j = r, r = n) : (a = e.charAt(j), de.test(a) ? j++ : (a = n, I === 0 && U(io)), a === n ? (j = r, r = n) : r = i = [i, a]), t = r === n ? r : e.substring(t, j)), t;
	}
	function K() {
		let t, r, i, a, o, s, c, l, u, d;
		return t = j, e.charCodeAt(j) === 92 ? (r = "\\", j++) : (r = n, I === 0 && U(da)), r !== n && (M = t, r = "\\"), (t = r) === n && (t = j, e.charCodeAt(j) === 47 ? (r = "/", j++) : (r = n, I === 0 && U(la)), r !== n && (M = t, r = "/"), (t = r) === n && (t = j, e.charCodeAt(j) === 98 ? (r = "b", j++) : (r = n, I === 0 && U(is)), r !== n && (M = t, r = "\b"), (t = r) === n && (t = j, e.charCodeAt(j) === 102 ? (r = "f", j++) : (r = n, I === 0 && U(as)), r !== n && (M = t, r = "\f"), (t = r) === n && (t = j, e.charCodeAt(j) === 110 ? (r = "n", j++) : (r = n, I === 0 && U(os)), r !== n && (M = t, r = "\n"), (t = r) === n && (t = j, e.charCodeAt(j) === 114 ? (r = "r", j++) : (r = n, I === 0 && U(ss)), r !== n && (M = t, r = "\r"), (t = r) === n && (t = j, e.charCodeAt(j) === 116 ? (r = "t", j++) : (r = n, I === 0 && U(cs)), r !== n && (M = t, r = "	"), (t = r) === n && (t = j, e.charCodeAt(j) === 117 ? (r = "u", j++) : (r = n, I === 0 && U(ls)), r === n ? (j = t, t = n) : (a = i = j, o = e.charAt(j), S.test(o) ? j++ : (o = n, I === 0 && U(us)), o === n ? (j = a, a = n) : (s = e.charAt(j), it.test(s) ? j++ : (s = n, I === 0 && U(ds)), s === n || (c = q()) === n || (l = q()) === n ? (j = a, a = n) : a = o = [
			o,
			s,
			c,
			l
		]), (i = a === n ? a : e.substring(i, j)) === n ? (j = t, t = n) : (e.substr(j, 2) === "\\u" ? (a = "\\u", j += 2) : (a = n, I === 0 && U(ec)), a === n ? (j = t, t = n) : (s = o = j, c = e.charAt(j), S.test(c) ? j++ : (c = n, I === 0 && U(us)), c === n ? (j = s, s = n) : (l = e.charAt(j), at.test(l) ? j++ : (l = n, I === 0 && U(tc)), l === n || (u = q()) === n || (d = q()) === n ? (j = s, s = n) : s = c = [
			c,
			l,
			u,
			d
		]), (o = s === n ? s : e.substring(o, j)) === n ? (j = t, t = n) : (M = t, t = function(e, t) {
			return String.fromCharCode(parseInt(e, 16), parseInt(t, 16));
		}(i, o))))), t === n && (t = j, e.charCodeAt(j) === 117 ? (r = "u", j++) : (r = n, I === 0 && U(ls)), r === n ? (j = t, t = n) : (a = i = j, (o = q()) === n || (s = q()) === n || (c = q()) === n || (l = q()) === n ? (j = a, a = n) : a = o = [
			o,
			s,
			c,
			l
		], (i = a === n ? a : e.substring(i, j)) === n ? (j = t, t = n) : (M = j, a = function(e) {
			let t = parseInt(e, 16);
			return t >= 55296 && t <= 57343;
		}(i), (a = a ? n : void 0) === n ? (j = t, t = n) : (M = t, t = function(e) {
			return String.fromCharCode(parseInt(e, 16));
		}(i)))))))))))), t;
	}
	function q() {
		let t;
		return t = e.charAt(j), ot.test(t) ? j++ : (t = n, I === 0 && U(nc)), t;
	}
	function J() {
		let t;
		return t = e.charAt(j), ae.test(t) ? j++ : (t = n, I === 0 && U(sn)), t;
	}
	function Y() {
		let t, r;
		for (I++, t = [], r = e.charAt(j), st.test(r) ? j++ : (r = n, I === 0 && U(k)); r !== n;) t.push(r), r = e.charAt(j), st.test(r) ? j++ : (r = n, I === 0 && U(k));
		return I--, t;
	}
	function ef(e) {
		return e.length > 1e3 && R("Member name too long (maximum 1000 characters)"), e;
	}
	ac = a();
	let X = ac !== n && j === e.length;
	function tf() {
		throw ac !== n && j < e.length && U({ type: "end" }), function(e, t, n) {
			return new nn(nn.buildMessage(e, t), e, t, n);
		}(F, P < e.length ? oc(P) : null, P < e.length ? H(P, P + 1) : H(P, P));
	}
	if (t.peg$library) return {
		peg$result: ac,
		peg$currPos: j,
		peg$FAILED: n,
		peg$maxFailExpected: F,
		peg$maxFailPos: P,
		peg$success: X,
		peg$throw: X ? void 0 : tf
	};
	if (X) return ac;
	tf();
}
var an = /* @__PURE__ */ new Set([
	"eq",
	"ne",
	"lt",
	"le",
	"gt",
	"ge"
]), on = {
	length: {
		args: ["value"],
		logical: !1
	},
	count: {
		args: ["nodes"],
		logical: !1
	},
	value: {
		args: ["nodes"],
		logical: !1
	},
	match: {
		args: ["value", "value"],
		logical: !0
	},
	search: {
		args: ["value", "value"],
		logical: !0
	}
}, sn = (e) => {
	throw new et(1, 1, e);
}, cn = (e) => e.type === "root" || e.type === "current", ln = (e) => {
	for (let t = e.next; t; t = t.next) {
		let e = t.value;
		if (e.type !== "bracketMember" && (e.type !== "dot" || e.value.type === "wildcard")) return !1;
	}
	return !0;
}, un = /* @__PURE__ */ new Set([
	"(",
	")",
	"*",
	"+",
	"-",
	".",
	"?",
	"[",
	"\\",
	"]",
	"^",
	"n",
	"r",
	"t",
	"{",
	"|",
	"}"
]), dn = /* @__PURE__ */ new Set(/* @__PURE__ */ "L.Ll.Lm.Lo.Lt.Lu.M.Mc.Me.Mn.N.Nd.Nl.No.P.Pc.Pd.Pe.Pf.Pi.Po.Ps.Z.Zl.Zp.Zs.S.Sc.Sk.Sm.So.C.Cc.Cf.Cn.Co".split(".")), er = (e) => e >= 55296 && e <= 56319, tr = (e) => e >= 56320 && e <= 57343, nr = (e) => e !== void 0 && e >= "0" && e <= "9", rr = (e, t) => {
	let n = e.charCodeAt(t);
	return er(n) && tr(e.charCodeAt(t + 1)) ? {
		text: e.slice(t, t + 2),
		length: 2,
		code: (n - 55296) * 1024 + (e.charCodeAt(t + 1) - 56320) + 65536
	} : er(n) || tr(n) ? null : {
		text: e[t],
		length: 1,
		code: n
	};
}, ir = (e, t) => {
	let n = e[t + 1];
	return n === void 0 || !un.has(n) ? null : n === "n" ? {
		text: "\\n",
		length: 2,
		code: 10
	} : n === "r" ? {
		text: "\\r",
		length: 2,
		code: 13
	} : n === "t" ? {
		text: "\\t",
		length: 2,
		code: 9
	} : {
		text: "\\" + n,
		length: 2,
		code: n.charCodeAt(0)
	};
}, ar = (e, t) => {
	if (e[t + 2] !== "{") return null;
	let n = e.indexOf("}", t + 3);
	if (n === -1 || n - (t + 3) > 2) return null;
	let r = e.slice(t + 3, n);
	return dn.has(r) ? {
		text: `\\${e[t + 1]}{${r}}`,
		length: n + 1 - t
	} : null;
}, or = (e, t) => {
	let n = e[t];
	return n === "\\" ? ir(e, t) : n === void 0 || n === "-" || n === "[" || n === "]" ? null : rr(e, t);
}, sr = (e, t) => {
	let n = t + 1, r = "[";
	e[n] === "^" && (r += "^", n++);
	let i = !0;
	for (;;) {
		let a = e[n];
		if (a === void 0) return null;
		if (a === "]") return i ? null : {
			text: r + "]",
			length: n + 1 - t
		};
		if (a === "-") {
			if (!i && e[n + 1] !== "]") return null;
			r += "-", n++, i = !1;
			continue;
		}
		if (i = !1, a === "\\" && (e[n + 1] === "p" || e[n + 1] === "P")) {
			let t = ar(e, n);
			if (t === null) return null;
			r += t.text, n += t.length;
			continue;
		}
		let o = or(e, n);
		if (o === null) return null;
		if (n += o.length, e[n] === "-" && e[n + 1] !== "]") {
			let t = or(e, n + 1);
			if (t === null || t.code < o.code) return null;
			r += o.text + "-" + t.text, n += 1 + t.length;
		} else r += o.text;
	}
}, cr = (e, t) => {
	let n = t + 1, r = n;
	for (; nr(e[n]);) n++;
	if (n === r) return null;
	if (e[n] === ",") for (n++; nr(e[n]);) n++;
	return e[n] === "}" ? {
		text: e.slice(t, n + 1),
		length: n + 1 - t
	} : null;
}, lr = (e) => {
	let t = "", n = 0, r = !1, i = 0;
	for (; i < e.length;) {
		let a = e[i];
		switch (a) {
			case "|":
				t += "|", r = !1, i++;
				continue;
			case "(":
				n++, t += "(", r = !1, i++;
				continue;
			case ")":
				if (n === 0) return null;
				n--, t += ")", r = !0, i++;
				continue;
			case "*":
			case "+":
			case "?":
				if (!r) return null;
				t += a, r = !1, i++;
				continue;
			case "{": {
				let n = r ? cr(e, i) : null;
				if (n === null) return null;
				t += n.text, r = !1, i += n.length;
				continue;
			}
			case ".":
				t += ".", i++;
				break;
			case "[": {
				let n = sr(e, i);
				if (n === null) return null;
				t += n.text, i += n.length;
				break;
			}
			case "\\":
				if (e[i + 1] === "p" || e[i + 1] === "P") {
					let n = ar(e, i);
					if (n === null) return null;
					t += n.text, i += n.length;
				} else {
					let n = ir(e, i);
					if (n === null) return null;
					t += n.text === "\\-" ? "-" : n.text, i += n.length;
				}
				break;
			case "]":
			case "}": return null;
			default: {
				let n = rr(e, i);
				if (n === null) return null;
				t += n.text, i += n.length;
			}
		}
		r = !0;
	}
	return n === 0 ? t : null;
}, ur = 1e3, dr = 1e3, ei = 16, ti = /^[dgimsuy]*$/, ni = (e) => {
	let t = 0;
	for (let n = 0; n + 2 < e.length; n++) e[n] === "\\" && (e[n + 1] === "p" || e[n + 1] === "P") && e[n + 2] === "{" && t++;
	return t;
}, D = class extends Error {}, ri = 0, ii = 1, ai = 2, oi = 3, si = 4, ci = 5, li = ue(2, 31) - 1, ui = (e, t) => {
	let n = e.op.length, r = e.scratch ?? {
		clist: new Int32Array(n),
		nlist: new Int32Array(n),
		onList: new Int32Array(n),
		stack: new Int32Array(n),
		atomGen: new Int32Array(e.atoms.length),
		atomHit: new Uint8Array(e.atoms.length),
		gen: 0,
		step: 0
	};
	return e.scratch = void 0, (r.gen > li - t - 2 || r.step > li - t - 2) && (r.onList.fill(0), r.atomGen.fill(0), r.gen = 0, r.step = 0), r;
}, di = /* @__PURE__ */ new Set([
	"^",
	"$",
	"\\",
	".",
	"*",
	"+",
	"?",
	"(",
	")",
	"[",
	"]",
	"{",
	"}",
	"|",
	"/"
]), ea = /^\{(\d+)(?:,(\d*))?\}/, ta = /^[0-9a-fA-F]{4}/, na = /^\(\?([ims]*)(?:-([ims]*))?:/, ra = (e) => e === 10 || e === 13 || e === 8232 || e === 8233, ia = class {
	constructor(e, t, n, r = !1) {
		this.src = e, this.unicode = t, this.iregexp = r, this.i = 0, this.mods = {
			i: n.includes("i"),
			m: n.includes("m"),
			s: n.includes("s")
		};
	}
	atom(e, t) {
		return {
			t: "atom",
			src: e,
			literal: t,
			mods: this.mods
		};
	}
	parse() {
		let e = this.parseAlt();
		if (this.i < this.src.length) throw new D("unexpected character");
		return e;
	}
	parseAlt() {
		let e = [this.parseSeq()];
		for (; this.src[this.i] === "|";) this.i++, e.push(this.parseSeq());
		return e.length === 1 ? e[0] : {
			t: "alt",
			alts: e
		};
	}
	parseSeq() {
		let e = [];
		for (; this.i < this.src.length && this.src[this.i] !== "|" && this.src[this.i] !== ")";) e.push(this.parseTerm());
		return e.length === 1 ? e[0] : {
			t: "cat",
			items: e
		};
	}
	parseTerm() {
		let e = this.src[this.i];
		return e === "^" ? (this.i++, {
			t: "bol",
			multiline: this.mods.m
		}) : e === "$" ? (this.i++, {
			t: "eol",
			multiline: this.mods.m
		}) : this.parseQuantifier(this.parseAtom());
	}
	parseAtom() {
		let { src: e } = this, t = this.i, n = e[t];
		if (n === "(") {
			let n = this.mods;
			if (e[t + 1] === "?") {
				let r = na.exec(e.slice(t, t + 12));
				if (!r) throw new D("lookaround or named group");
				let i = b({}, n);
				for (let e of r[1]) i[e] = !0;
				for (let e of r[2] ?? "") i[e] = !1;
				this.mods = i, this.i = t + r[0].length;
			} else this.i = t + 1;
			let r = this.parseAlt();
			if (e[this.i] !== ")") throw new D("unclosed group");
			return this.i++, this.mods = n, r;
		}
		if (n === "[") {
			let n = t + 1;
			for (e[n] === "^" && n++; n < e.length && e[n] !== "]";) n += e[n] === "\\" ? 2 : 1;
			if (n >= e.length) throw new D("unclosed class");
			return this.i = n + 1, this.atom(e.slice(t, this.i));
		}
		if (n === ".") return this.i++, this.atom(this.iregexp ? "[^\\n\\r]" : ".");
		if (n === "\\") return !this.unicode && e[t + 1] === "c" && !/[a-zA-Z]/.test(e[t + 2] ?? "") ? (this.i = t + 1, this.atom("\\\\", "\\")) : (this.i = t + this.escapeLength(t), this.atom(e.slice(t, this.i)));
		if (n === "*" || n === "+" || n === "?" || n === ")") throw new D("nothing to repeat");
		let r = e.codePointAt(t), i = this.unicode && r > 65535 ? String.fromCodePoint(r) : n;
		return this.i = t + i.length, this.atom(di.has(i) ? `\\${i}` : i, i);
	}
	escapeLength(e) {
		let { src: t, unicode: n } = this, r = t[e + 1];
		if (r === void 0) throw new D("trailing backslash");
		if (r === "b" || r === "B") throw new D("word boundary");
		if (r >= "1" && r <= "9") throw new D("backreference");
		if (r === "0") {
			if (n) return 2;
			let r = 2;
			for (; r < 4 && /[0-7]/.test(t[e + r] ?? "");) r++;
			return r;
		}
		if (r === "c") return 3;
		if (r === "x" && /^[0-9a-fA-F]{2}/.test(t.slice(e + 2))) return 4;
		if (n && (r === "p" || r === "P" || r === "u") && t[e + 2] === "{") {
			let n = t.indexOf("}", e + 3);
			if (n === -1) throw new D("unclosed escape");
			return n - e + 1;
		}
		if (r === "u" && ta.test(t.slice(e + 2))) {
			let r = parseInt(t.slice(e + 2, e + 6), 16);
			if (n && r >= 55296 && r <= 56319 && t.slice(e + 6, e + 8) === "\\u") {
				let n = t.slice(e + 8, e + 12);
				if (ta.test(n) && parseInt(n, 16) >= 56320 && parseInt(n, 16) <= 57343) return 12;
			}
			return 6;
		}
		return 2;
	}
	parseQuantifier(e) {
		let { src: t } = this, n = t[this.i], r, i;
		if (n === "*") r = 0, i = 1e400, this.i++;
		else if (n === "+") r = 1, i = 1e400, this.i++;
		else if (n === "?") r = 0, i = 1, this.i++;
		else if (n === "{") {
			let n = ea.exec(t.slice(this.i));
			if (!n) return e;
			r = Number(n[1]), i = n[2] === void 0 ? r : n[2] === "" ? 1e400 : Number(n[2]), this.i += n[0].length;
		} else return e;
		if (t[this.i] === "?" && this.i++, r > ur || i !== 1e400 && i > ur) throw new D("repetition too large");
		return {
			t: "rep",
			node: e,
			min: r,
			max: i
		};
	}
}, aa = class {
	constructor(e) {
		this.unicode = e, this.op = [], this.x = [], this.y = [], this.atoms = [], this.atomIds = /* @__PURE__ */ new Map(), this.work = 0;
	}
	emit(e, t = 0, n = 0) {
		if (this.op.length >= ur) throw new D("pattern too large");
		return this.op.push(e), this.x.push(t), this.y.push(n), this.op.length - 1;
	}
	atomId(e) {
		let t = (e.mods.i ? "i" : "") + (e.mods.s ? "s" : "") + (this.unicode ? "u" : ""), n = `${t}/${e.src}`, r = this.atomIds.get(n);
		return r === void 0 && (r = this.atoms.length, this.atoms.push({
			re: RegExp(`^(?:${e.src})$`, t),
			literal: e.mods.i ? void 0 : e.literal
		}), this.atomIds.set(n, r)), r;
	}
	finish() {
		this.emit(ci);
	}
	compile(e) {
		if (++this.work > 4 * ur) throw new D("pattern too large");
		switch (e.t) {
			case "atom":
				this.emit(ri, this.atomId(e));
				return;
			case "bol":
				this.emit(oi, +!!e.multiline);
				return;
			case "eol":
				this.emit(si, +!!e.multiline);
				return;
			case "cat":
				for (let t of e.items) this.compile(t);
				return;
			case "alt": {
				let t = [];
				for (let n = 0; n < e.alts.length - 1; n++) {
					let r = this.emit(ii);
					this.x[r] = r + 1, this.compile(e.alts[n]), t.push(this.emit(ai)), this.y[r] = this.op.length;
				}
				this.compile(e.alts[e.alts.length - 1]);
				for (let e of t) this.x[e] = this.op.length;
				return;
			}
			case "rep":
				for (let t = 0; t < e.min; t++) this.compile(e.node);
				if (e.max === 1e400) {
					let t = this.emit(ii);
					this.x[t] = t + 1, this.compile(e.node), this.emit(ai, t), this.y[t] = this.op.length;
				} else {
					let t = [];
					for (let n = e.min; n < e.max; n++) {
						let n = this.emit(ii);
						this.x[n] = n + 1, t.push(n), this.compile(e.node);
					}
					for (let e of t) this.y[e] = this.op.length;
				}
		}
	}
}, oa = (e, t, n) => {
	try {
		new RegExp(e, t);
		let r = t.includes("u"), i = new ia(e, r, t, n).parse(), a = new aa(r);
		return a.compile(i), a.finish(), {
			op: a.op,
			x: a.x,
			y: a.y,
			atoms: a.atoms,
			unicode: r,
			sticky: t.includes("y")
		};
	} catch (e) {
		if (e instanceof RangeError) throw e;
		return null;
	}
}, sa = (e, t, n, r) => {
	let { op: i, x: a, y: o, atoms: s, unicode: c, sticky: l } = e, u = n.regexWork ?? n, { clist: d, nlist: f } = r, p = 0, m = 0, { onList: ee, stack: h, atomGen: g, atomHit: te } = r, _ = r.gen, ne = r.step;
	r.gen = _ + t.length + 2, r.step = ne + t.length + 2;
	let v = 0, y = !1, re = (e, n, r) => {
		let s = 0;
		h[s++] = r;
		let c = 0;
		for (; s > 0;) {
			let r = h[--s];
			if (ee[r] !== _) switch (ee[r] = _, ++c === 64 && (u(c), c = 0), i[r]) {
				case ri:
					e[n++] = r;
					break;
				case ci: return u(c), y = !0, n;
				case ai:
					h[s++] = a[r];
					break;
				case ii:
					h[s++] = o[r], h[s++] = a[r];
					break;
				case oi:
					(v === 0 || a[r] === 1 && ra(t.charCodeAt(v - 1))) && (h[s++] = r + 1);
					break;
				case si: (v === t.length || a[r] === 1 && ra(t.charCodeAt(v))) && (h[s++] = r + 1);
			}
		}
		return u(c), n;
	};
	if (_++, p = re(d, 0, 0), y) return !0;
	for (; v < t.length;) {
		if (p === 0 && l) return !1;
		let e = (c ? t.codePointAt(v) : t.charCodeAt(v)) > 65535 ? 2 : 1, n = t.slice(v, v + e), r = ne + v + 1;
		_++, m = 0, v += e;
		for (let e = 0; e < p; e++) {
			let t = d[e], i = a[t];
			if (g[i] !== r) {
				g[i] = r;
				let e = s[i];
				te[i] = (e.literal === void 0 ? e.re.test(n) : e.literal === n) ? 1 : 0;
			}
			if (te[i] === 1 && (m = re(f, m, t + 1), y)) return !0;
		}
		if (!l && (m = re(f, m, 0), y)) return !0;
		let i = d;
		d = f, f = i, p = m;
	}
	return !1;
}, ca = (e, t, n) => {
	let r = ui(e, t.length);
	try {
		return sa(e, t, n, r);
	} finally {
		e.scratch = r;
	}
}, la = 256, ua = /* @__PURE__ */ new Map(), da = 0, eo = (e, t, n, r, i = !1) => {
	if (e.length > dr || t.length > 7 || !ti.test(t)) return null;
	let a = `${t}/${+!!n}/${+!!i}`, o = ua.get(e)?.get(a);
	if (o !== void 0) return r(e.length), o;
	let s = Array.from(e).join(""), c = ni(s) > ei ? null : oa(n ? `^(?:${s})$` : s, t, i);
	da >= la && (ua.clear(), da = 0);
	let l = ua.get(s);
	return l === void 0 && ua.set(s, l = /* @__PURE__ */ new Map()), l.set(a, c), da++, r(s.length + (c === null ? 0 : c.op.length)), c;
}, to = (e, t, n) => {
	var r;
	return (r = n.regexProgram) == null || r.call(n, e.op.length), ca(e, t, n);
}, no = class {
	constructor(e) {
		this.nodes = e;
	}
}, ro = (e) => {
	let t = !1;
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		if (r === "\\" && n + 1 < e.length) {
			let r = e[n + 1];
			if ((r === "b" || r === "B") && !t) return !0;
			n++;
		} else r === "[" && !t ? t = !0 : r === "]" && t && (t = !1);
	}
	return !1;
}, io = (e) => {
	for (let t = 0; t < e.length; t++) {
		let n = e[t];
		if (n === "\\") {
			let n = e[t + 1];
			if (n >= "1" && n <= "9") return !1;
			t++;
		} else if (n === "(" && e[t + 1] === "?") {
			let n = e[t + 2];
			if (n === "=" || n === "!") return !1;
			if (n === "<") {
				let n = e[t + 3];
				if (n === "=" || n === "!" || /[a-zA-Z]/.test(n ?? "")) return !1;
			}
		}
	}
	return !ro(e);
}, O = 256, ao = /* @__PURE__ */ new Map(), oo = (e, t) => {
	let n = ao.get(e);
	return n === void 0 && (n = io(e), ao.size >= O && ao.clear(), ao.set(Array.from(e).join(""), n)), t(e.length), n;
}, so = /* @__PURE__ */ new Map(), co = (e, t) => {
	let n = so.get(e);
	return n === void 0 && ((n = lr(e)) !== null && (n = Array.from(n).join("")), so.size >= O && so.clear(), so.set(Array.from(e).join(""), n)), t(e.length), n;
}, lo = 256, uo = (e, t, n, r, i, a, o = !1) => {
	let s = a === void 0 ? void 0 : i.regexSites, c = s?.get(a);
	if (c === void 0) {
		if (e.length > dr) c = null;
		else if (o) {
			let n = co(e, i);
			c = n === null ? null : eo(n, t, r, i, !0);
		} else c = oo(e, i) ? eo(e, t, r, i) : null;
		s !== void 0 && (s.size >= lo && s.clear(), s.set(a, c));
	}
	return c !== null && to(c, n, i);
}, es = {
	length: (e, t) => {
		let n = e[0];
		if (T(n)) {
			t(n.length);
			let e = n.length;
			for (let t = 0; t < n.length - 1; t++) {
				let r = n.charCodeAt(t);
				if (r >= 55296 && r <= 56319) {
					let r = n.charCodeAt(t + 1);
					r >= 56320 && r <= 57343 && (e--, t++);
				}
			}
			return e;
		}
		if (w(n)) return C(n);
		if (ut(n)) {
			let e = st(n);
			return t(e.length), e.length;
		}
	},
	count: (e) => e[0].nodes.length,
	match: (e, t, n) => {
		let r = e[0], i = e[1];
		return !T(r) || !T(i) ? !1 : uo(i, "u", r, !0, t, n, !0);
	},
	search: (e, t, n) => {
		let r = e[0], i = e[1];
		return !T(r) || !T(i) ? !1 : uo(i, "u", r, !1, t, n, !0);
	},
	value: (e) => {
		let { nodes: t } = e[0];
		return t.length === 1 ? t[0] : void 0;
	}
}, ts = (e, t, n = x) => e === void 0 && t === void 0 || rt(e, t, n), ns = (e, t, n = x) => !rt(e, t, n), rs = (e) => e >= 55296 && e <= 57343 ? e + 8192 : e >= 57344 ? e - 2048 : e, is = (e, t) => {
	let n = Math.min(e.length, t.length);
	for (let r = 0; r < n; r++) {
		let n = e.charCodeAt(r), i = t.charCodeAt(r);
		if (n !== i) return rs(n) - rs(i);
	}
	return e.length - t.length;
}, as = (e, t, n = x) => dt(e) && dt(t) ? e < t : T(e) && T(t) ? (n(Math.min(e.length, t.length)), is(e, t) < 0) : !1, os = (e, t, n = x) => as(e, t, n) || ts(e, t, n), ss = (e, t, n = x) => dt(e) && dt(t) ? e > t : T(e) && T(t) ? (n(Math.min(e.length, t.length)), is(e, t) > 0) : !1, cs = (e, t, n = x) => ss(e, t, n) || ts(e, t, n), ls = (e, t) => typeof e == "string" && typeof t == "string" && e.length === t.length ? e.length : 0, us = (e, t, n) => {
	let r = C(e);
	for (let i = 0; i < r; i++) {
		let r = it(e, i);
		if (n(1 + ls(r, t)), r === t || r !== r && t !== t) return i;
	}
	return -1;
}, ds = (e) => typeof e == "number" ? "n" + String(e) : typeof e == "string" ? "s" + e : e, ec = (e) => typeof e == "string" && e.length + 1 > at, tc = (e, t, n) => {
	let r = n?.get(e);
	if (r) return r;
	let i = {
		set: /* @__PURE__ */ new Set(),
		long: []
	}, a = C(e);
	for (let n = 0; n < a; n++) {
		let r = it(e, n);
		t(1 + (typeof r == "string" ? r.length : 0)), ec(r) ? i.long.push(r) : i.set.add(ds(r));
	}
	return n?.set(e, i), i;
}, nc = ({ set: e, long: t }, n, r) => {
	if (ec(n)) {
		for (let e of t) if (r(1 + ls(e, n)), e === n) return !0;
		return !1;
	}
	return e.size === 0 ? (r(), !1) : (r(1 + (typeof n == "string" ? 2 * n.length : 0)), e.has(ds(n)));
}, k = (e, t, n) => {
	let r = C(e);
	for (let i = 0; i < r; i++) if (n(), S(e, i) && t(e[i])) return !0;
	return !1;
}, A = {
	eq: ts,
	ne: ns,
	lt: as,
	le: os,
	gt: ss,
	ge: cs,
	in: (e, t, n = x) => w(t) ? us(t, e, n) !== -1 : !1,
	nin: (e, t, n = x) => w(t) ? us(t, e, n) === -1 : !1,
	subsetof: (e, t, n = x, r) => {
		if (!w(e) || !w(t)) return !1;
		let i = tc(t, n, r);
		return !k(e, (e) => !nc(i, e, n), n);
	},
	anyof: (e, t, n = x, r) => {
		if (!w(e) || !w(t)) return !1;
		let i = tc(t, n, r);
		return k(e, (e) => nc(i, e, n), n);
	},
	noneof: (e, t, n = x, r) => {
		if (!w(e) || !w(t)) return !1;
		let i = tc(t, n, r);
		return !k(e, (e) => nc(i, e, n), n);
	},
	sizeof: (e, t) => !w(e) && !T(e) || !w(t) && !T(t) ? !1 : (w(e) ? C(e) : e.length) === (w(t) ? C(t) : t.length),
	size: (e, t) => !w(e) && !T(e) || !dt(t) ? !1 : (w(e) ? C(e) : e.length) === t
}, rc = (e, t, n, r = x, i) => !T(e) || !T(t) ? !1 : uo(i !== void 0 && r.regexSites?.has(i) === !0 ? "" : t.slice(1, -1), n, e, !1, r, i), j = (e) => e.replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/\x08/g, "\\b").replace(/\f/g, "\\f").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/\t/g, "\\t").replace(/[\x00-\x07\x0b\x0e-\x1f]/g, (e) => "\\u00" + e.charCodeAt(0).toString(16).padStart(2, "0")), M = (e, t) => e.concat(`[${t}]`), N = (e, t) => e < 0 ? t + e : e, P = (e, t) => {
	let n = C(e), r = N(t, n);
	return r >= 0 && r < n ? {
		exists: !0,
		value: S(e, r) ? e[r] : void 0,
		index: r
	} : { exists: !1 };
}, F = (e, t) => {
	for (let n of t) e.push(n);
}, I = 1e6, ic = 100, ac = 1e6, L = 20, R = 1e4, oc = 1e4, z = class {
	constructor(e) {
		this.weight = 0, this.nodes = 0, this.stringPositions = 0, this.done = !1, this.seen = /* @__PURE__ */ new Set(), this.frames = [], this.visit(e);
	}
	advance(e) {
		let t = this.nodes + e, { frames: n } = this;
		for (; n.length > 0 && this.nodes < t;) {
			let e = n[n.length - 1];
			if (e.i >= e.length) {
				n.pop();
				continue;
			}
			let t = e.i++;
			if (e.keys === null) {
				let n = e.container;
				if (e.indices !== null) {
					let r = Number(e.indices[t]);
					S(n, r) && this.visit(n[r]);
				} else if (S(n, t)) this.visit(n[t]);
				else if (++e.holes > oc) {
					let r = e.length, i = Object.getOwnPropertyNames(n).filter((e) => {
						let n = Number(e);
						return Number.isInteger(n) && n > t && n < r && String(n) === e;
					});
					e.indices = i, e.length = i.length, e.i = 0;
				}
			} else {
				let n = e.container, r = e.keys[t];
				if (!S(n, r)) continue;
				this.weight += r.length, this.visit(n[r]);
			}
		}
		n.length === 0 && (this.done = !0);
	}
	visit(e) {
		if (this.nodes++, this.weight += typeof e == "string" ? 1 + e.length : 1, typeof e == "string" && (this.stringPositions += 1 + e.length), typeof e == "object" && e && !this.seen.has(e)) {
			if (this.seen.add(e), w(e)) this.frames.push({
				container: e,
				keys: null,
				indices: null,
				length: C(e),
				i: 0,
				holes: 0
			});
			else if (ut(e)) {
				let t = Object.keys(e);
				this.frames.push({
					container: e,
					keys: t,
					indices: null,
					length: t.length,
					i: 0,
					holes: 0
				});
			}
		}
	}
}, B = class {
	constructor(e, t = {}) {
		this.steps = 0, this.largestRegexProgram = 0, this.regexSteps = 0, this.rootQueryCache = /* @__PURE__ */ new Map(), this.setCaches = /* @__PURE__ */ new Map(), this.siteSetCache = (e) => {
			let t = this.setCaches.get(e);
			return t === void 0 && (t = /* @__PURE__ */ new WeakMap(), this.setCaches.set(e, t)), t;
		}, this.canonicalNames = /* @__PURE__ */ new Map(), this.canonicalName = (e, t) => {
			let n = this.canonicalNames.get(e);
			return n === void 0 && (this.tick(t.length), n = Object.keys({ [t]: 0 })[0], this.canonicalNames.set(e, n), this.escapedNames.has(n) || this.escapedNames.set(n, j(n))), n;
		}, this.escapedNames = /* @__PURE__ */ new Map(), this.formatStringLiteralPath = (e, t) => {
			let n = this.escapedNames.get(t);
			return n === void 0 && (this.tick(t.length), n = j(t), this.escapedNames.set(t, n)), e.concat(`['${n}']`);
		}, this.forEachElement = (e, t) => {
			let n = C(e);
			for (let r = 0; r < n; r++) this.tick(), S(e, r) && t(e[r], r);
		}, this.retained = 0, this.retain = () => {
			if (!(++this.retained <= this.retainedLimit)) {
				if (this.adaptiveLimit) {
					let e = this.weigher ??= new z(this.rootPayload.value);
					for (; !e.done;) if (e.advance(Math.max(R, Math.ceil((this.retained - this.retainedLimit) / L))), this.raiseLimits(e), this.retained <= this.retainedLimit) return;
					if (this.raiseLimits(e), this.retained <= this.retainedLimit) return;
				}
				throw new tt(`Query retains more than ${this.retainedLimit} nodes`);
			}
		}, this.raiseLimits = (e) => {
			let t = Math.min(this.regexSteps, this.largestRegexProgram * e.stringPositions);
			this.stepLimit = Math.max(I, ic * e.weight) + t, this.retainedLimit = Math.max(ac, L * e.nodes);
		}, this.tick = Object.assign((e = 1) => {
			if (this.steps += e, !(this.steps <= this.stepLimit)) {
				if (this.adaptiveLimit) {
					let e = this.weigher ??= new z(this.rootPayload.value);
					for (; !e.done;) if (e.advance(Math.max(R, Math.ceil((this.steps - this.stepLimit) / ic))), this.raiseLimits(e), this.steps <= this.stepLimit) return;
					if (this.raiseLimits(e), this.steps <= this.stepLimit) return;
				}
				throw new tt(`Query exceeded ${this.stepLimit} evaluation steps`);
			}
		}, {
			regexProgram: (e) => {
				this.largestRegexProgram = Math.max(this.largestRegexProgram, e);
			},
			regexWork: (e) => {
				this.regexSteps += e, this.tick(e);
			},
			regexSites: /* @__PURE__ */ new Map()
		}), this.readsCurrent = /* @__PURE__ */ new WeakMap(), this.invariantResults = /* @__PURE__ */ new Map(), this.isInvariant = (e) => (this.readsCurrent.has(e) || this.classify(e), !this.readsCurrent.get(e)), this.classify = (e) => {
			let t = this.readsCurrent, n = [], r = (e) => {
				if (typeof e != "object" || !e) return !1;
				let r = t.get(e);
				if (r !== void 0) return r;
				let i = e.type;
				if (i === "current") return t.set(e, !0), !0;
				if (i === "filterExpression" || i === "value") return t.set(e, !1), !1;
				let a = Object.values(e);
				n.push({
					node: e,
					children: a,
					i: 0,
					reads: !1
				});
			};
			for (r(e); n.length > 0;) {
				let e = n[n.length - 1];
				e.i < e.children.length ? r(e.children[e.i++]) === !0 && (e.reads = !0) : (t.set(e.node, e.reads), n.pop(), e.reads && n.length > 0 && (n[n.length - 1].reads = !0));
			}
		}, this.memoInvariant = (e, t) => {
			if (!this.isInvariant(e)) return t();
			if (this.invariantResults.has(e)) return this.invariantResults.get(e);
			let n = t();
			return this.invariantResults.set(e, n), n;
		}, this.handleRootQuery = (e, t) => {
			if (this.rootQueryCache.has(e)) return this.rootQueryCache.get(e);
			let n = this.handleSubscript(this.rootPayload, t);
			return this.rootQueryCache.set(e, n), n;
		}, this.handleIdentifier = (e, t) => this.selectMember(e, t), this.handleStringLiteral = (e, t) => this.selectMember(e, t), this.selectMember = ({ value: e, paths: t }, n) => {
			if (!ut(e)) return;
			let r = this.canonicalName(n, n.value);
			if (S(e, r)) return {
				value: e[r],
				paths: this.formatStringLiteralPath(t, r)
			};
		}, this.handleWildcard = ({ value: e, paths: t }) => {
			if (w(e)) {
				let n = [];
				return this.forEachElement(e, (e, r) => {
					this.retain(), n.push({
						value: e,
						paths: M(t, r)
					});
				}), n;
			}
			if (ut(e)) {
				let n = st(e);
				this.tick(n.length);
				let r = [];
				for (let i of n) S(e, i) && (this.retain(), r.push({
					value: e[i],
					paths: this.formatStringLiteralPath(t, i)
				}));
				return r;
			}
			return [];
		}, this.handleNumericLiteral = ({ value: e, paths: t }, n) => {
			if (!w(e)) return;
			let r = P(e, n.value);
			if (r.exists) return {
				value: r.value,
				paths: M(t, r.index)
			};
		}, this.handleDotNumericLiteral = ({ value: e, paths: t }, n) => {
			if (w(e)) {
				let r = P(e, n.value);
				return r.exists ? {
					value: r.value,
					paths: M(t, r.index)
				} : void 0;
			}
			if (ut(e)) {
				let r = String(n.value);
				return S(e, r) ? {
					value: e[r],
					paths: this.formatStringLiteralPath(t, r)
				} : void 0;
			}
		}, this.handleSlices = ({ value: e, paths: t }, n) => {
			if (!w(e)) return [];
			let r = C(e), i = n.step ?? 1, a, o, s, c;
			if (i === 0) return [];
			i > 0 ? (a = n.start === null ? 0 : N(n.start, r), o = n.end === null ? r : N(n.end, r)) : (a = n.start === null ? r - 1 : N(n.start, r), o = n.end === null ? -r - 1 : N(n.end, r)), i > 0 ? (s = Math.max(a, 0), c = Math.min(o, r)) : (c = Math.min(a, r - 1), s = Math.max(o, -1));
			let l = [], u = i > 0 ? s : c;
			for (; i > 0 && u < c || i < 0 && u > s;) this.tick(), this.retain(), l.push({
				value: S(e, u) ? e[u] : void 0,
				paths: M(t, u)
			}), u += i;
			return l;
		}, this.handleUnions = (e, t) => {
			let n = [];
			for (let r of t.values) switch (this.tick(), r.type) {
				case "identifier":
					if (ut(e.value)) {
						let t = this.handleIdentifier(e, r);
						E(t) && (this.retain(), n.push(t));
					}
					break;
				case "stringLiteral":
					if (ut(e.value)) {
						let t = this.handleStringLiteral(e, r);
						E(t) && (this.retain(), n.push(t));
					}
					break;
				case "numericLiteral":
					if (w(e.value)) {
						let t = this.handleNumericLiteral(e, r);
						E(t) && (this.retain(), n.push(t));
					}
					break;
				case "wildcard":
					F(n, this.handleWildcard(e));
					break;
				case "slices":
				case "filterExpression": F(n, this.handleBracketExpressionContent(e, r));
			}
			return n;
		}, this.handleDotdot = (e, t) => {
			let n = [];
			return this.collectDotdot(e, t, n), n;
		}, this.collectDotdot = (e, t, n) => {
			let r = t.value, i = [];
			this.tick();
			let a = e;
			for (; a !== void 0;) {
				let e = a.value;
				switch (r.type) {
					case "bracketMember": {
						let e = this.handleBracketMemberContent(a, r.value);
						E(e) && (this.retain(), n.push(e));
						break;
					}
					case "bracketExpression":
						F(n, this.handleBracketExpressionContent(a, r.value));
						break;
					case "wildcard":
						F(n, this.handleWildcard(a));
						break;
					case "identifier": {
						let e = this.handleIdentifier(a, r);
						E(e) && (this.retain(), n.push(e));
					}
				}
				if (ut(e)) {
					let t = st(e);
					this.tick(t.length), i.push({
						parent: a,
						keys: t,
						length: t.length,
						i: 0
					});
				} else w(e) && i.push({
					parent: a,
					keys: null,
					length: C(e),
					i: 0
				});
				for (a = void 0; i.length > 0;) {
					let e = i[i.length - 1];
					if (e.i >= e.length) {
						i.pop();
						continue;
					}
					let t = e.i++;
					if (e.keys === null) {
						this.tick();
						let n = e.parent.value;
						if (!S(n, t)) continue;
						a = {
							value: n[t],
							paths: M(e.parent.paths, t)
						};
					} else {
						let n = e.parent.value, r = e.keys[t];
						if (!S(n, r)) continue;
						a = {
							value: n[r],
							paths: this.formatStringLiteralPath(e.parent.paths, r)
						};
					}
					break;
				}
			}
		}, this.handleOperationContent = (e, t) => {
			switch (this.tick(), t.type) {
				case "root": return this.handleRootQuery(t, t.next);
				case "current": return this.handleSubscript(e, t.next);
				case "value": return {
					value: t.value,
					paths: e.paths
				};
				case "groupOperation": return this.memoInvariant(t, () => this.handleOperationContent(e, t.value));
				case "functionCall": return {
					value: this.handleFunctionCall(e, t),
					paths: e.paths
				};
				case "operation": {
					let n = [], r = t;
					for (; r.type === "operation";) n.push({
						operator: r.operator,
						right: r.right
					}), r = r.left;
					let i = this.handleOperationContent(e, r)?.value;
					this.tick(n.length);
					for (let t = n.length - 1; t >= 0; t--) {
						let r = this.handleOperationContent(e, n[t].right)?.value;
						if (!dt(i) || !dt(r)) i = void 0;
						else switch (n[t].operator) {
							case "plus":
								i += r;
								break;
							case "minus":
								i -= r;
								break;
							case "div":
								i = r === 0 ? void 0 : i / r;
								break;
							case "multi": i *= r;
						}
					}
					return dt(i) ? {
						value: i,
						paths: e.paths
					} : void 0;
				}
			}
		}, this.handleComparator = (e, t) => this.memoInvariant(t, () => this.evaluateComparator(e, t)), this.evaluateComparator = (e, t) => {
			let n = this.handleOperationContent(e, t.left)?.value;
			if (t.operator === "empty") return !w(n) && !T(n) ? !1 : (w(n) ? C(n) : n.length) === 0;
			if (t.operator === "reg") return rc(n, t.right.value, t.right.opts, this.tick, t);
			let r = this.handleOperationContent(e, t.right)?.value, i = A[t.operator];
			if (i) {
				let e = this.isInvariant(t.right) ? this.siteSetCache(t.right) : void 0;
				return i(n, r, this.tick, e);
			}
			return !1;
		}, this.handleLogicalExpression = (e, t) => this.memoInvariant(t, () => this.evaluateLogicalExpression(e, t)), this.evaluateLogicalExpression = (e, t) => {
			let n = [], r = !this.isInvariant(t), i = t;
			for (; i.type === "logicalExpression" && (i === t || !r || !this.isInvariant(i));) n.push({
				operator: i.operator,
				right: i.right
			}), i = i.left;
			this.tick(n.length);
			let a = this.handleFilterExpressionContent(e, i);
			for (let t = n.length - 1; t >= 0; t--) (n[t].operator === "and" ? a : !a) && (a = this.handleFilterExpressionContent(e, n[t].right));
			return a;
		}, this.handleFunctionCall = (e, t) => this.memoInvariant(t, () => this.evaluateFunctionCall(e, t)), this.evaluateFunctionCall = (e, t) => {
			let n = t.name === "count" || t.name === "value", r = t.args.map((t) => {
				let r = this.handleOperationContent(e, t);
				return !n || t.type !== "root" && t.type !== "current" ? r?.value : r?.isIndefinite ? new no(r.value) : new no(E(r?.value) ? [r?.value] : []);
			}), i = es[t.name], a = t.args[1], o = a?.type === "stringLiteral" || a?.subtype === "string";
			return i ? i(r, this.tick, o ? t : void 0) : void 0;
		}, this.handleFilterExpressionContent = (e, t) => {
			switch (this.tick(), t.type) {
				case "logicalExpression": return this.handleLogicalExpression(e, t);
				case "comparator": return this.handleComparator(e, t);
				case "groupExpression": return this.memoInvariant(t, () => this.handleFilterExpressionContent(e, t.value));
				case "notExpression": return this.memoInvariant(t, () => !this.handleFilterExpressionContent(e, t.value));
				case "functionCall": return !!this.handleFunctionCall(e, t);
				case "root": {
					let e = this.handleRootQuery(t, t.next);
					return e?.isIndefinite ? Array.isArray(e.value) && e.value.length > 0 : E(e);
				}
				case "current": {
					let n = this.handleSubscript(e, t.next);
					return n?.isIndefinite ? Array.isArray(n.value) && n.value.length > 0 : E(n);
				}
				case "value": return !!t.value;
			}
		}, this.handleBracketMemberContent = (e, t) => {
			switch (t.type) {
				case "identifier": return this.handleIdentifier(e, t);
				case "numericLiteral": return this.handleNumericLiteral(e, t);
				case "stringLiteral": return this.handleStringLiteral(e, t);
			}
		}, this.handleBracketExpressionContent = (e, t) => {
			let n = e.value;
			switch (t.type) {
				case "filterExpression": {
					let r = [];
					if (w(n)) this.forEachElement(n, (n, i) => {
						let a = {
							value: n,
							paths: M(e.paths, i)
						};
						this.handleFilterExpressionContent(a, t.value) && (this.retain(), r.push(a));
					});
					else if (ut(n)) {
						let i = st(n);
						this.tick(i.length);
						for (let a of i) {
							if (!S(n, a)) continue;
							let i = {
								value: n[a],
								paths: this.formatStringLiteralPath(e.paths, a)
							};
							this.handleFilterExpressionContent(i, t.value) && (this.retain(), r.push(i));
						}
					}
					return r;
				}
				case "unions": return this.handleUnions(e, t);
				case "wildcard": return this.handleWildcard(e);
				case "slices": return this.handleSlices(e, t);
			}
		}, this.isIndefiniteSegment = (e) => {
			let t = e.value;
			return t.type === "bracketExpression" || t.type === "dotdot" || t.type === "dot" && t.value.type === "wildcard";
		}, this.selectMany = (e, t) => {
			let n = t.value;
			switch (n.type) {
				case "bracketExpression": return this.handleBracketExpressionContent(e, n.value);
				case "dotdot": return this.handleDotdot(e, n);
				default: return this.handleWildcard(e);
			}
		}, this.selectOne = (e, t) => {
			let n = t.value;
			switch (n.type) {
				case "bracketMember": return this.handleBracketMemberContent(e, n.value);
				case "dot":
					if (n.value.type === "identifier") return this.handleIdentifier(e, n.value);
					if (n.value.type === "numericLiteral") return this.handleDotNumericLiteral(e, n.value);
			}
		}, this.handleSubscript = (e, t) => {
			if (t === null) return e;
			let n = [], r = [{
				node: e,
				segment: t
			}], i = !1;
			for (; r.length > 0;) {
				let { node: e, segment: t } = r.pop(), a;
				if (this.isIndefiniteSegment(t)) i = !0, a = this.selectMany(e, t);
				else {
					this.tick();
					let n = this.selectOne(e, t);
					if (!E(n)) continue;
					a = [n];
				}
				let o = t.next;
				if (o === null) F(n, a);
				else for (let e = a.length - 1; e >= 0; e--) r.push({
					node: a[e],
					segment: o
				});
			}
			if (!i) return n[0];
			let a = [], o = [];
			for (let e of n) a.push(e.value), o.push(e.paths);
			return {
				value: a,
				paths: o,
				isIndefinite: !0
			};
		}, this.handleRoot = (e) => {
			try {
				return this.handleSubscript(this.rootPayload, e.next);
			} catch (e) {
				throw ct(e) ? new tt("Query is nested too deeply") : lt(e) ? new tt("Query result is too large") : e;
			}
		}, this.rootPayload = {
			value: e,
			paths: "$"
		}, this.adaptiveLimit = t.maxSteps === void 0, this.stepLimit = t.maxSteps ?? I, this.retainedLimit = this.adaptiveLimit ? ac : 1e400;
	}
}, V = (e, t, n) => {
	let r = function(e) {
		let t;
		try {
			t = rn(e);
		} catch (e) {
			if (ct(e)) throw new et(1, 1, "Expression is nested too deeply");
			if (e instanceof RangeError) throw new et(1, 1, "Expression is too large to parse");
			if (e && typeof e == "object" && "location" in e && "message" in e) {
				let t = e;
				throw new et(t.location.start.line, t.location.start.column, t.message);
			}
			throw e;
		}
		return function(e) {
			let t = [{
				node: e,
				context: "nodes"
			}], n = (e) => {
				for (let n = e.next; n; n = n.next) {
					let e = n.value;
					if (e.type === "dotdot" && (e = e.value), e.type !== "bracketExpression") continue;
					let r = e.value, i = r.type === "unions" ? r.values : [r];
					for (let e of i) e.type === "filterExpression" && t.push({
						node: e.value,
						context: "test"
					});
				}
			};
			for (; t.length > 0;) {
				let { node: e, context: r } = t.pop();
				if (typeof e != "object" || !e) continue;
				let i = e;
				if (cn(i)) r === "value" && !ln(i) && sn("A non-singular query cannot be compared or used as a value: use a name or an index in each segment"), n(i);
				else switch (r === "nodes" && sn(`Expected a query, found ${String(i.type)}`), i.type) {
					case "logicalExpression":
					case "notExpression":
					case "groupExpression":
						i.type === "logicalExpression" ? t.push({
							node: i.left,
							context: "test"
						}, {
							node: i.right,
							context: "test"
						}) : t.push({
							node: i.value,
							context: "test"
						});
						break;
					case "comparator": {
						let e = an.has(i.operator) ? "value" : "any";
						t.push({
							node: i.left,
							context: e
						}), i.operator !== "reg" && t.push({
							node: i.right,
							context: e
						});
						break;
					}
					case "functionCall": {
						let e = i.name, n = on[e], a = i.args;
						a.length !== n.args.length && sn(`${e}() takes ${n.args.length} argument${n.args.length > 1 ? "s" : ""}, found ${a.length}`), r === "test" && !n.logical && sn(`The result of ${e}() must be compared`), r === "value" && n.logical && sn(`The result of ${e}() cannot be compared`), a.forEach((e, r) => t.push({
							node: e,
							context: n.args[r]
						}));
						break;
					}
					case "operation":
						t.push({
							node: i.left,
							context: "value"
						}, {
							node: i.right,
							context: "value"
						});
						break;
					case "groupOperation":
						t.push({
							node: i.value,
							context: r === "any" ? "any" : "value"
						});
						break;
					case "value": r === "test" && sn("A literal must be compared");
				}
			}
		}(t), t;
	}(t), i = new B(e, n).handleRoot(r);
	return !i?.isIndefinite && n.returnArray ? i === void 0 ? [] : [i.value] : i?.value;
}, sc = (e, t, n) => {
	let r = [];
	for (let i of t) {
		let t = V(e, i, n);
		E(t) && r.push(t);
	}
	return r;
}, H = (e, t, n = {}) => {
	try {
		return w(t) ? sc(e, t, n) : V(e, t, n);
	} catch (e) {
		if (!n.hideExceptions) throw e;
		return n.returnArray ? [] : void 0;
	}
}, 
// ../json-renderers-run-instructions-steps-single/src/v5/applyStaticInstruction.js
U = {
	unshift: (e, t) => e?.unshift(structuredClone(t)),
	push: (e, t) => e?.push(structuredClone(t)),
	unshiftSerialToRows: (e, t) => {
		e?.forEach((e, n) => {
			let r = structuredClone(t);
			r.textContent = n + 1, e?.children?.unshift(r);
		});
	},
	pushToRows: (e, t) => {
		e?.forEach((e) => {
			e?.children?.push(structuredClone(t));
		});
	}
}, cc = (e, t, n = !1) => {
	let r = ae[e.templateKey];
	if (r === void 0) throw Error(`Instruction spec not found: ${e.templateKey}`);
	let i = H(t, e.destinationPath?.jsonPath, { returnArray: !0 });
	return (0, U[e.destinationPath?.action])?.(i[0], r), n && console.log("template : ", i, r), n && console.log("state : ", t), t;
}, lc = (e, t) => {
	if (!((e) => typeof e == "object" && !!e && !Array.isArray(e))(e)) return;
	let n = {};
	for (let [r, i] of Object.entries(e)) n[r] = W(t, i);
	return n;
}, 
// node_modules/json-transformer-funcs-primitive/src/v12/forChildren/index.js
uc = (e, t) => {
	let n = structuredClone(e);
	if (Array.isArray(n)) return n.map((e) => W(t, e));
}, 
// node_modules/json-transformer-funcs-primitive/src/v12/commonReplace.js
dc = (e, t, n) => {
	n && console.log("inStringTemplate, inElement : ", e, t);
	let r = typeof t == "object" && !!t && "rowData" in t;
	if (e === "${agg:count}" && r) return Array.isArray(t.rowData) ? t.rowData.length : void 0;
	if (e === "${rowValue}") {
		if (r) return t.rowData;
		if (typeof t == "string") return t;
	}
	return e.replace(/\$\{(\w+)\}/g, (e, n) => t[n] === void 0 ? e : t[n]);
}, 
// node_modules/json-transformer-funcs-primitive/src/v12/guard/index.js
el = (e, t, n) => {
	if (n && console.log("inElement : ", e), n && console.log("inTemplate : ", t, typeof e), t == null) throw TypeError("inTemplate is required");
	if (typeof t != "object" && typeof t != "string") throw TypeError("inTemplate must be an object or string");
	if (e === null || typeof e != "object" && typeof e != "string" || Array.isArray(e)) throw TypeError("inElement must be an object or string");
	return !0;
}, 
// node_modules/json-transformer-funcs-primitive/src/v12/registerGlobal/meta.js
tl = {
	name: "json-transformer-funcs-primitive",
	version: "1.11.1"
}, 
// node_modules/json-transformer-funcs-primitive/src/v12/registerGlobal/index.js
nl = (e) => {
	typeof globalThis < "u" && e && (globalThis.ks ??= {}, globalThis.ks.transformer ??= {}, globalThis.ks.transformer.funcs ??= {}, globalThis.ks.transformer.funcs.primitive = {
		meta: tl,
		applyTemplate: e
	});
}, 
// node_modules/json-transformer-funcs-primitive/src/v12/index.js
W = (e, t, n) => {
	n && console.log("localElement, localTemplate : ", e, t), el(e, t, n);
	let r = structuredClone(t);
	return typeof r == "string" ? dc(r, e) : (typeof r != "object" || !r || ("textContent" in r && (r.textContent = ((e, t, n) => dc(e, t, n))(r?.textContent, e, n)), "attributes" in r && (r.attributes = lc(r?.attributes, e)), "children" in r && (r.children = uc(r?.children, e))), r);
};
nl(W);
// node_modules/json-transformer-funcs-one-dimension/src/v11/guard/index.js
var rl = (e, t, n) => {
	if (n && (console.log("inSource : ", e), console.log("inTemplate : ", t)), !Array.isArray(e)) throw TypeError("inSource must be an Array");
	if (e.length === 0) throw Error("inSource cannot be empty");
	if (!t || typeof t != "object" && typeof t != "string" && Array.isArray(inElement)) throw TypeError("inTemplate must be an object or string");
	return !0;
}, 
// node_modules/json-transformer-funcs-one-dimension/src/v11/register/meta.js
il = {
	name: "json-transformer-funcs-one-dimension",
	version: "1.10.1"
}, 
// node_modules/json-transformer-funcs-one-dimension/src/v11/register/index.js
al = (e, t) => {
	if (typeof globalThis < "u") return globalThis.ks ??= {}, globalThis.ks.transformer ??= {}, globalThis.ks.transformer.funcs ??= {}, globalThis.ks.transformer.funcs.oneDimension = {
		meta: il,
		individualTemplate: e,
		template: t
	}, globalThis.ks.transformer.funcs.oneDimension;
}, 
// node_modules/json-transformer-funcs-one-dimension/src/v11/index.js
ol = (e, t, n) => {
	let r = t;
	return rl(e, r, n), e.map((e) => W(e, r, n));
};
al((e, t) => (rl(e, t), e.map((e) => W(e, e[t]))), ol);
// node_modules/json-transformer-funcs-two-dimensions/src/v10/index.js
var sl = ({ outer: e = [], outerSpec: t, getInner: n, innerSpec: r } = {}) => e.map((e) => {
	let i = W(e, t), a = n ? n(e) : [];
	return i.children = a.length > 0 ? ol(a, r) : [], i;
}), cl = ({ columns: e = [], data: t = [], columnSpec: n, rowSpec: r } = {}) => sl({
	outer: Array.isArray(t) ? t : t?.data ?? t?.rows ?? [],
	outerSpec: r,
	innerSpec: n,
	getInner: (t) => e.map((e) => ({
		...e,
		rowValue: t[e.columnName]
	}))
}), ll = ({ columns: e = [], data: t = [], rows: n, columnSpec: r, rowSpec: i } = {}) => {
	let a = n ?? (Array.isArray(t) ? t : t?.data ?? t?.rows ?? []);
	return sl({
		outer: e,
		outerSpec: r,
		innerSpec: i,
		getInner: (e) => Array.isArray(e.options) && e.options.length > 0 ? e.options.map((e) => typeof e == "object" ? e : { rowValue: e }) : a.map((t) => ({
			...t,
			rowValue: t[e.columnName] ?? t.value ?? t
		}))
	});
}, 
// ../json-renderers-run-instructions-steps-single/src/v5/buildResult.js
ul = {
	applyTemplate: (e, t) => W(t, ae[e.templateKey]),
	fromCollection: (e, t) => ol(t, ae[e.templateKey]),
	rowOnColumn: (e, t) => cl({
		columns: t.columns,
		data: t.rows,
		columnSpec: ae[e.templateKey?.columnKey],
		rowSpec: ae[e.templateKey?.rowKey]
	}),
	columnOnRow: (e, t) => ll({
		columns: t.columns,
		data: t.rows,
		columnSpec: ae[e.templateKey?.columnKey],
		rowSpec: ae[e.templateKey?.rowKey]
	})
}, dl = (e, t) => {
	let n = ul[e.func];
	if (!n) throw Error(`Unsupported instruction func: ${e.func}`);
	return n(e, t);
}, 
// ../json-renderers-run-instructions-steps-single/src/v5/readSource.js
eu = {
	applyTemplate: (e, t) => H(t, e.sourcePath),
	fromCollection: (e, t) => H(t, e.sourcePath),
	rowOnColumn: (e, t) => ({
		columns: H(t, e.sourcePath?.columns),
		rows: H(t, e.sourcePath?.rows)
	}),
	columnOnRow: (e, t) => ({
		columns: H(t, e.sourcePath?.columns),
		rows: H(t, e.sourcePath?.rows)
	})
}, tu = (e, t) => {
	let n = eu[e.func];
	if (!n) throw Error(`Unsupported instruction func: ${e.func}`);
	return n(e, t);
}, 
// ../json-renderers-run-instructions-steps-single/src/v5/writeResult.js
nu = (e, t, n) => {
	let r = H(t, e.destinationPath?.jsonPath, { returnArray: !0 })[0] ?? (Array.isArray(t.base) ? t.base : null);
	r && (e.func === "applyTemplate" ? r.push(n) : r.push(...n));
}, 
// ../json-renderers-run-instructions-steps-single/src/v5/registerGlobal/meta.js
ru = {
	name: "json-renderers-run-instructions-steps-single",
	version: "1.5.1"
}, 
// ../json-renderers-run-instructions-steps-single/src/v5/registerGlobal/index.js
iu = (e) => {
	typeof globalThis < "u" && e && (globalThis.ks ??= {}, globalThis.ks.jsonRenderers ??= {}, globalThis.ks.jsonRenderers.runInstructions ??= {}, globalThis.ks.jsonRenderers.runInstructions.steps ??= {}, globalThis.ks.jsonRenderers.runInstructions.steps.single = {
		meta: ru,
		runInstructions: e
	});
}, 
// ../json-renderers-run-instructions-steps-single/src/v5/index.js
au = (e, t, n = !1) => {
	if (n && console.log("start : ", e, t), e.skipIf && H(t.base, e.skipIf, { returnArray: !0 }).length > 0) return t;
	if (e.func === null) return cc(e, t, n);
	let r = tu(e, t);
	n && console.log("source : ", r);
	let i = dl(e, r);
	return n && console.log("result : ", i), nu(e, t, i), n && console.log("state : ", t), t;
};
iu(au);
// ../json-renderers-run-instructions-steps/src/v20/single/index.js
var ou = (e, t, n = !1) => {
	let r = c[e];
	if (!r) throw Error(`Single instruction not found: ${e}`);
	return au(v(e, r), t, n);
}, 
// node_modules/json-renderers-run-instructions-steps-multi/src/v2/guard/error.js
su = (e, t, n = {}) => {
	throw n.type === "multi" ? Error(`Invalid multi instruction "${e}" at step ${n.stepIndex + 1}: ${t}`) : Error(`Invalid single instruction "${e}": ${t}`);
}, 
// node_modules/json-renderers-run-instructions-steps-multi/src/v2/guard/func.js
cu = /* @__PURE__ */ new Set([
	null,
	"applyTemplate",
	"fromCollection",
	"rowOnColumn",
	"columnOnRow"
]), lu = (e, t, n) => {
	let r = (t) => su(e, t, n);
	(!t || typeof t != "object" || Array.isArray(t)) && r("expected an instruction object"), cu.has(t.func) || r(`unsupported or missing func "${t.func}"`);
}, 
// node_modules/json-renderers-run-instructions-steps-multi/src/v2/guard/destinationPath.js
uu = /* @__PURE__ */ new Set([
	"unshift",
	"push",
	"unshiftSerialToRows",
	"pushToRows"
]), du = (e, t, n) => {
	let r = (t) => su(e, t, n), i = t.destinationPath;
	(!i || typeof i != "object" || Array.isArray(i)) && r("destinationPath must be an object"), (typeof i.jsonPath != "string" || i.jsonPath.trim().length === 0) && r("destinationPath.jsonPath must be a non-empty string"), t.func === null && !uu.has(i.action) && r(`unsupported or missing destinationPath.action "${i.action}"`);
}, ed = (e, t, n) => {
	let r = (t) => su(e, t, n), i = (e, t) => {
		typeof e == "string" && e.trim().length > 0 || r(`${t} must be a non-empty string`), g[e] === void 0 && r(`template was not found for ${t} "${e}"`);
	};
	if (t.func === "rowOnColumn" || t.func === "columnOnRow") {
		let e = t.templateKey;
		(!e || typeof e != "object" || Array.isArray(e)) && r("templateKey must contain rowKey and columnKey"), i(e.rowKey, "templateKey.rowKey"), i(e.columnKey, "templateKey.columnKey");
	} else i(t.templateKey, "templateKey");
}, 
// node_modules/json-renderers-run-instructions-steps-multi/src/v2/guard/sourcePath.js
td = (e) => typeof e == "string" && e.trim().length > 0, nd = (e, t, n) => {
	let r = (t) => su(e, t, n);
	if (t.func === null) return;
	if (t.func === "applyTemplate" || t.func === "fromCollection") {
		td(t.sourcePath) || r("sourcePath must be a non-empty string");
		return;
	}
	let i = t.sourcePath;
	(!i || typeof i != "object" || Array.isArray(i)) && r("sourcePath must contain rows and columns paths"), td(i.rows) && td(i.columns) || r("sourcePath.rows and sourcePath.columns must be non-empty strings");
}, 
// node_modules/json-renderers-run-instructions-steps-multi/src/v2/guard/index.js
rd = (e, t, n = { type: "single" }) => (lu(e, t, n), du(e, t, n), ed(e, t, n), nd(e, t, n), t), 
// node_modules/json-renderers-run-instructions-steps-multi/src/v2/guardMultiSteps.js
id = (e, t) => {
	if (!Array.isArray(t)) throw Error(`Multi instruction not found: ${e}`);
	return t.forEach((t, n) => {
		rd(e, t, {
			type: "multi",
			stepIndex: n
		});
	}), t;
}, 
// node_modules/declarative-instructions-multi/src/v4/index.js
ad = {
	"options-serial": [
		{
			narration: "Prepend the serial column width to the table colgroup.",
			destinationPath: {
				action: "unshift",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-colgroup'].children"
			},
			sourcePath: null,
			templateKey: "colGroupForSerial",
			func: null
		},
		{
			narration: "Prepend the serial header cell to the table header row.",
			destinationPath: {
				action: "unshift",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-header-row'].children"
			},
			sourcePath: null,
			templateKey: "headerSerialCell",
			func: null
		},
		{
			narration: "Prepend the serial number cell into each table body row.",
			destinationPath: {
				action: "unshiftSerialToRows",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-body'].children"
			},
			sourcePath: null,
			templateKey: "buildBodyCell",
			func: null
		},
		{
			narration: "Prepend the serial footer cell to the table footer row.",
			destinationPath: {
				action: "unshift",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-footer-row'].children"
			},
			sourcePath: null,
			templateKey: "headerSerialCell",
			func: null
		}
	],
	"options-options-showButton": [
		{
			narration: "Append the options column width to the table colgroup.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-colgroup'].children"
			},
			sourcePath: null,
			templateKey: "colGroupForOption",
			func: null
		},
		{
			narration: "Append the options header cell to the table header row.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-header-row'].children"
			},
			sourcePath: null,
			templateKey: "headerForOption",
			func: null
		},
		{
			narration: "Append the options button cell into each table body row.",
			destinationPath: {
				action: "pushToRows",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-body'].children"
			},
			sourcePath: null,
			templateKey: "optionsButtonCell",
			func: null
		},
		{
			narration: "Append the options footer cell to the table footer row.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-footer-row'].children"
			},
			sourcePath: null,
			templateKey: "tdWithButtonSaveWarning",
			func: null
		}
	],
	"options-options-showEditButton": [
		{
			narration: "Append edit column width.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-colgroup'].children"
			},
			sourcePath: null,
			templateKey: "colGroupForEditOption",
			func: null
		},
		{
			narration: "Append edit header.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-header-row'].children"
			},
			sourcePath: null,
			templateKey: "headerForEditOption",
			func: null
		},
		{
			narration: "Append edit button cells to table rows.",
			destinationPath: {
				action: "pushToRows",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-body'].children"
			},
			sourcePath: null,
			templateKey: "optionsEditButtonCell",
			func: null
		},
		{
			narration: "Append an empty footer cell for the edit action column.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-footer-row'].children"
			},
			sourcePath: null,
			templateKey: "emptyCell",
			func: null
		}
	],
	"options-options-showDeleteButton": [
		{
			narration: "Append delete column width.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-colgroup'].children"
			},
			sourcePath: null,
			templateKey: "colGroupForDeleteOption",
			func: null
		},
		{
			narration: "Append delete header.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-header-row'].children"
			},
			sourcePath: null,
			templateKey: "headerForDeleteOption",
			func: null
		},
		{
			narration: "Append delete button cells to table rows.",
			destinationPath: {
				action: "pushToRows",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-body'].children"
			},
			sourcePath: null,
			templateKey: "optionsDeleteButtonCell",
			func: null
		},
		{
			narration: "Append an empty footer cell for the delete action column.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-footer-row'].children"
			},
			sourcePath: null,
			templateKey: "emptyCell",
			func: null
		}
	],
	"card-with-footer": [
		{
			narration: "Build card header content.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'card-header'].children"
			},
			sourcePath: "$.data",
			templateKey: "buildCardHeaderTemplate",
			func: "applyTemplate"
		},
		{
			narration: "Build card body content.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'card-body'].children"
			},
			sourcePath: "$.data",
			templateKey: "buildCardBodyTemplate",
			func: "applyTemplate"
		},
		{
			narration: "Build card footer content.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'card-footer'].children"
			},
			sourcePath: "$.data",
			templateKey: "buildCardFooterTemplate",
			func: "applyTemplate"
		}
	],
	"table-search-toolbar": [
		{
			narration: "Insert the search toolbar frame before the table.",
			destinationPath: {
				action: "unshift",
				jsonPath: "$.base.children"
			},
			sourcePath: null,
			templateKey: "searchToolbar",
			func: null,
			skipIf: "$..*[?@.attributes['data-role'] == 'search-toolbar']"
		},
		{
			narration: "Insert the search label into its configured slot.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'search-label-slot'].children"
			},
			sourcePath: null,
			templateKey: "searchLabel",
			func: null,
			skipIf: "$..*[?@.attributes.id == 'table-title']"
		},
		{
			narration: "Insert the search helper text into its configured slot.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'search-helper-slot'].children"
			},
			sourcePath: null,
			templateKey: "searchHelper",
			func: null,
			skipIf: "$..*[?@.attributes.id == 'search-feedback']"
		},
		{
			narration: "Insert the search input into its configured slot.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'search-input-slot'].children"
			},
			sourcePath: null,
			templateKey: "searchInput",
			func: null,
			skipIf: "$..*[?@.attributes.id == 'tableSearch']"
		}
	]
}, 
// node_modules/jsonpathly/dist/index.mjs
od = Object.defineProperty, sd = Object.getOwnPropertySymbols, cd = Object.prototype.hasOwnProperty, ld = Object.prototype.propertyIsEnumerable, ud = Math.pow, dd = (e, t, n) => t in e ? od(e, t, {
	enumerable: !0,
	configurable: !0,
	writable: !0,
	value: n
}) : e[t] = n, G = (e, t) => {
	for (var n in t ||= {}) cd.call(t, n) && dd(e, n, t[n]);
	if (sd) for (var n of sd(t)) ld.call(t, n) && dd(e, n, t[n]);
	return e;
}, K = class extends Error {
	constructor(e, t, n) {
		super(n), this.name = "JSONPathSyntaxError", this.line = e, this.charPositionInLine = t, this.msg = n;
	}
}, q = class extends Error {
	constructor() {
		super(...arguments), this.name = "JSONPathLimitError";
	}
}, J = () => void 0, Y = (e, t, n, r) => {
	if (r(), typeof e == "string" && typeof t == "string" && e.length === t.length && r(e.length), e === t) return !0;
	if (e === null || t === null || e === void 0 || t === void 0 || typeof e != typeof t || Array.isArray(e) !== Array.isArray(t)) return !1;
	if (Array.isArray(e) && Array.isArray(t)) {
		let r = Z(e);
		return r === Z(t) && (n.push({
			x: e,
			y: t,
			keys: null,
			length: r,
			i: 0
		}), !0);
	}
	if (typeof e == "object" && typeof t == "object") {
		let i = af(e), a = af(t);
		return r(i.length + a.length), i.length === a.length && (n.push({
			x: e,
			y: t,
			keys: i,
			length: i.length,
			i: 0
		}), !0);
	}
	return !1;
}, ef = (e, t, n = J) => {
	let r = [];
	if (!Y(e, t, r, n)) return !1;
	for (; r.length > 0;) {
		let e = r[r.length - 1];
		if (e.i >= e.length) r.pop();
		else if (e.keys === null) {
			let t = e.i++;
			if (!Y(tf(e.x, t), tf(e.y, t), r, n)) return !1;
		} else {
			let t = e.i++, i = e.keys[t], a = e.x, o = e.y;
			if (n(i.length), !X(o, i) || !X(a, i)) return !1;
			let s = a[i];
			if (!X(o, i) || !Y(s, o[i], r, n)) return !1;
		}
	}
	return !0;
}, X = (e, t) => Object.prototype.hasOwnProperty.call(e, t), tf = (e, t) => X(e, t) ? e[t] : void 0, nf = 16383, rf = 1e3, af = (e) => {
	let t = Object.keys(e);
	for (let e of t) if (e.length > rf) throw new q(`Member name too long (maximum ${rf} characters)`);
	return t;
}, Z = (e) => {
	let t = e.length;
	if (!Number.isSafeInteger(t) || t < 0 || t > 0xffffffff) throw TypeError("Invalid array length");
	return t;
}, of = (e) => e instanceof RangeError && /call stack/i.test(e.message), Q = (e) => Array.isArray(e), sf = (e) => e instanceof RangeError && /Invalid (string|array|typed array) length|maximum size exceeded/i.test(e.message), cf = (e) => {
	if (typeof e != "object" || !e) return !1;
	let t = Object.getPrototypeOf(e);
	return t !== null && Object.getPrototypeOf(t) === null;
}, lf = (e) => typeof e == "number", $ = (e) => typeof e == "string", uf = (e) => e !== void 0;
function df(e) {
	if (!e || e.length === 0) return null;
	let t = null;
	for (let n = e.length - 1; n >= 0; n--) t = {
		type: "subscript",
		value: e[n],
		next: t
	};
	return t;
}
function ep(e, t, n) {
	return t.reduce((e, t) => n(e, t), e);
}
var tp = class extends SyntaxError {
	constructor(e, t, n, r) {
		super(e), this.expected = t, this.found = n, this.location = r, this.name = "SyntaxError";
	}
	format(e) {
		let t = "Error: " + this.message;
		if (this.location) {
			let n = null, r = e.find((e) => e.source === this.location.source);
			r && (n = r.text.split(/\r\n|\n|\r/g));
			let i = this.location.start, a = this.location.source && typeof this.location.source.offset == "function" ? this.location.source.offset(i) : i, o = this.location.source + ":" + a.line + ":" + a.column;
			if (n) {
				let e = this.location.end, r = "".padEnd(a.line.toString().length, " "), s = n[i.line - 1], c = (i.line === e.line ? e.column : s.length + 1) - i.column || 1;
				t += "\n --> " + o + "\n" + r + " |\n" + a.line + " | " + s + "\n" + r + " | " + "".padEnd(i.column - 1, " ") + "".padEnd(c, "^");
			} else t += "\n at " + o;
		}
		return t;
	}
	static buildMessage(e, t) {
		function n(e) {
			return e.codePointAt(0).toString(16).toUpperCase();
		}
		let r = Object.prototype.hasOwnProperty.call(RegExp.prototype, "unicode") ? /* @__PURE__ */ RegExp("[\\p{C}\\p{Mn}\\p{Mc}]", "gu") : null;
		function i(e) {
			return r ? e.replace(r, (e) => "\\u{" + n(e) + "}") : e;
		}
		function a(e) {
			return i(e.replace(/\\/g, "\\\\").replace(/"/g, "\\\"").replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, (e) => "\\x0" + n(e)).replace(/[\x10-\x1F\x7F-\x9F]/g, (e) => "\\x" + n(e)));
		}
		function o(e) {
			return i(e.replace(/\\/g, "\\\\").replace(/\]/g, "\\]").replace(/\^/g, "\\^").replace(/-/g, "\\-").replace(/\0/g, "\\0").replace(/\t/g, "\\t").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/[\x00-\x0F]/g, (e) => "\\x0" + n(e)).replace(/[\x10-\x1F\x7F-\x9F]/g, (e) => "\\x" + n(e)));
		}
		let s = {
			literal(e) {
				return "\"" + a(e.text) + "\"";
			},
			class(e) {
				let t = e.parts.map((e) => Array.isArray(e) ? o(e[0]) + "-" + o(e[1]) : o(e));
				return "[" + (e.inverted ? "^" : "") + t.join("") + "]" + (e.unicode ? "u" : "");
			},
			any() {
				return "any character";
			},
			end() {
				return "end of input";
			},
			other(e) {
				return e.description;
			}
		};
		function c(e) {
			return s[e.type](e);
		}
		return "Expected " + function(e) {
			let t = e.map(c);
			if (t.sort(), t.length > 0) {
				let e = 1;
				for (let n = 1; n < t.length; n++) t[n - 1] !== t[n] && (t[e] = t[n], e++);
				t.length = e;
			}
			switch (t.length) {
				case 1: return t[0];
				case 2: return t[0] + " or " + t[1];
				default: return t.slice(0, -1).join(", ") + ", or " + t[t.length - 1];
			}
		}(e) + " but " + (t ? "\"" + a(t) + "\"" : "end of input") + " found.";
	}
};
function np(e, t) {
	t = t === void 0 ? {} : t;
	let n = {}, r = t.grammarSource, i = { jsonpath: sc }, a = sc, o = "length", s = "count", c = "match", l = "search", u = "value", d = "subsetof", f = "anyof", p = "noneof", m = "sizeof", ee = "size", h = "empty", g = "true", te = "false", _ = "null", ne = /^[,\]]/, v = /^[+\-]/, y = /^[*\/]/, re = /^[a-zA-Z_]/, ie = /^[\x80-\uFFFF_]/, ae = /^[a-zA-Z0-9_]/, oe = /^[0-9@$\-]/, se = /^[^\/\\]/, ce = /^[gimsuy]/, le = /^[a-zA-Z_\x80-\uD7FF\uE000-\uFFFF]/, ue = /^[\uD800-\uDBFF]/, de = /^[\uDC00-\uDFFF]/, b = /^[0-9]/, et = /^[1-9]/, tt = /^[eE]/, x = /^["\\]/, nt = /^['\\]/, rt = /^[ -\uD7FF\uE000-\uFFFF]/, S = /^[dD]/, it = /^[89abAB]/, at = /^[c-fC-F]/, ot = /^[0-9a-fA-F]/, st = /^[ \t\n\r]/, C = R([",", "]"], !1, !1, !1), ct = L("length", !1), w = L("count", !1), lt = L("match", !1), ut = L("search", !1), dt = L("value", !1), T = R(["+", "-"], !1, !1, !1), E = R(["*", "/"], !1, !1, !1), en = oc("string"), tn = R([
		["a", "z"],
		["A", "Z"],
		"_"
	], !1, !1, !1), nn = R([["", "￿"], "_"], !1, !1, !1), rn = R([
		["a", "z"],
		["A", "Z"],
		["0", "9"],
		"_"
	], !1, !1, !1), an = L("-", !1), on = R([
		["0", "9"],
		"@",
		"$",
		"-"
	], !1, !1, !1), sn = L("$", !1), cn = L("@", !1), ln = L("..", !1), un = L(".", !1), dn = L("*", !1), er = L("&&", !1), tr = L("||", !1), nr = L("!", !1), rr = L("==", !1), ir = L("!=", !1), ar = L(">=", !1), or = L(">", !1), sr = L("<=", !1), cr = L("<", !1), lr = L("=~", !1), ur = L("in", !1), dr = L("nin", !1), ei = L("subsetof", !1), ti = L("anyof", !1), ni = L("noneof", !1), D = L("sizeof", !1), ri = L("size", !1), ii = L("empty", !1), ai = L("true", !1), oi = L("false", !1), si = L("null", !1), ci = L("{", !1), li = L("}", !1), ui = L("[", !1), di = L("]", !1), ea = L(":", !1), ta = L(",", !1), na = L("(", !1), ra = L(")", !1), ia = L("?", !1), aa = oc("regex"), oa = L("/", !1), sa = R(["/", "\\"], !0, !1, !1), ca = L("\\", !1), la = { type: "any" }, ua = R([
		"g",
		"i",
		"m",
		"s",
		"u",
		"y"
	], !1, !1, !1), da = R([
		["a", "z"],
		["A", "Z"],
		"_",
		["", "퟿"],
		["", "￿"]
	], !1, !1, !1), eo = R([["\ud800", "\udbff"]], !1, !1, !1), to = R([["\udc00", "\udfff"]], !1, !1, !1), no = R([["0", "9"]], !1, !1, !1), ro = oc("number"), io = L("0", !1), O = R([["1", "9"]], !1, !1, !1), ao = oc("integer"), oo = R(["e", "E"], !1, !1, !1), so = L("\"", !1), co = L("'", !1), lo = R(["\"", "\\"], !1, !1, !1), uo = R(["'", "\\"], !1, !1, !1), es = R([[" ", "퟿"], ["", "￿"]], !1, !1, !1), ts = L("b", !1), ns = L("f", !1), rs = L("n", !1), is = L("r", !1), as = L("t", !1), os = L("u", !1), ss = R(["d", "D"], !1, !1, !1), cs = R([
		"8",
		"9",
		"a",
		"b",
		"A",
		"B"
	], !1, !1, !1), ls = L("\\u", !1), us = R([["c", "f"], ["C", "F"]], !1, !1, !1), ds = R([
		["0", "9"],
		["a", "f"],
		["A", "F"]
	], !1, !1, !1), ec = R([
		" ",
		"	",
		"\n",
		"\r"
	], !1, !1, !1);
	function tc(e) {
		return "/" + e.map((e) => Array.isArray(e) ? e.join("") : e).join("") + "/";
	}
	function nc(e) {
		return e.join("");
	}
	let k = t.peg$currPos | 0, A = k, rc = [{
		line: 1,
		column: 1
	}], j = k, M = t.peg$maxFailExpected || [], N = t.peg$silentFails | 0, P = /* @__PURE__ */ new Map(), F;
	if (t.startRule) {
		if (!(t.startRule in i)) throw Error("Can't start parsing from rule \"" + t.startRule + "\".");
		a = i[t.startRule];
	}
	function I() {
		return e.substring(A, k);
	}
	function ic(e, t) {
		throw t = t === void 0 ? B(A, k) : t, function(e, t) {
			return new tp(e, null, null, t);
		}(e, t);
	}
	function ac(t = k) {
		let n = e.codePointAt(t);
		return n === void 0 ? "" : String.fromCodePoint(n);
	}
	function L(e, t) {
		return {
			type: "literal",
			text: e,
			ignoreCase: t
		};
	}
	function R(e, t, n, r) {
		return {
			type: "class",
			parts: e,
			inverted: t,
			ignoreCase: n,
			unicode: r
		};
	}
	function oc(e) {
		return {
			type: "other",
			description: e
		};
	}
	function z(t) {
		let n = rc[t], r;
		if (n) return n;
		if (t >= rc.length) r = rc.length - 1;
		else for (r = t; !rc[--r];);
		for (n = rc[r], n = {
			line: n.line,
			column: n.column
		}; r < t;) e.charCodeAt(r) === 10 ? (n.line++, n.column = 1) : n.column++, r++;
		return rc[t] = n, n;
	}
	function B(e, t, n) {
		let i = z(e), a = z(t), o = {
			source: r,
			start: {
				offset: e,
				line: i.line,
				column: i.column
			},
			end: {
				offset: t,
				line: a.line,
				column: a.column
			}
		};
		return n && r && typeof r.offset == "function" && (o.start = r.offset(o.start), o.end = r.offset(o.end)), o;
	}
	function V(e) {
		k < j || (k > j && (j = k, M = []), M.push(e));
	}
	function sc() {
		let t, r;
		return t = k, eu() === n ? (k = t, t = n) : (r = H(), function() {
			let t, r;
			return t = k, N++, e.length > k ? (r = e.charAt(k), k++) : (r = n, N === 0 && V(la)), N--, r === n ? t = void 0 : (k = t, t = n), t;
		}() === n ? (k = t, t = n) : (A = t, t = function(e) {
			return {
				type: "root",
				next: df(e)
			};
		}(r))), t;
	}
	function H() {
		let e, t, r, i, a;
		for (e = k, t = [], r = k, i = K(), (a = U()) === n ? (k = r, r = n) : r = i = [i, a]; r !== n;) t.push(r), r = k, i = K(), (a = U()) === n ? (k = r, r = n) : r = i = [i, a];
		return A = e, e = t = t.map((e) => e[1]);
	}
	function U() {
		let t;
		return (t = function() {
			let t, r;
			return t = k, function() {
				let t;
				return e.substr(k, 2) === ".." ? (t = "..", k += 2) : (t = n, N === 0 && V(ln)), t;
			}() === n || (r = function() {
				let e, t;
				return e = k, (t = tu()) !== n && (A = e, t = { type: "wildcard" }), (e = t) === n && (e = k, (t = dl()) !== n && (A = e, t = function(e) {
					return {
						type: "identifier",
						value: e
					};
				}(t)), (e = t) === n && (e = k, (t = cc()) !== n && (A = e, t = t), e = t)), e;
			}()) === n ? (k = t, t = n) : (A = t, t = function(e) {
				return {
					type: "dotdot",
					value: e
				};
			}(r)), t;
		}()) === n && (t = function() {
			let t, r, i;
			return t = k, (r = function() {
				let t;
				return e.charCodeAt(k) === 46 ? (t = ".", k++) : (t = n, N === 0 && V(un)), t;
			}()) === n || (i = function() {
				let e, t;
				return e = k, (t = tu()) !== n && (A = e, t = { type: "wildcard" }), (e = t) === n && (e = k, (t = dl()) !== n && (A = e, t = function(e) {
					return {
						type: "identifier",
						value: e
					};
				}(t)), e = t), e;
			}()) === n ? (k = t, t = n) : (A = t, t = function(e) {
				return {
					type: "dot",
					value: e
				};
			}(i)), t === n && (t = k, (r = cc()) !== n && (A = t, r = r), t = r), t;
		}()), t;
	}
	function cc() {
		let e, t;
		return e = k, cu() === n ? (k = e, e = n) : (K(), (t = function() {
			let e, t, r, i, a, o, s, c;
			if (e = k, (t = ol()) !== n) {
				for (r = [], i = k, a = K(), (o = du()) === n ? (k = i, i = n) : (s = K(), (c = ol()) === n ? (k = i, i = n) : i = a = [
					a,
					o,
					s,
					c
				]); i !== n;) r.push(i), i = k, a = K(), (o = du()) === n ? (k = i, i = n) : (s = K(), (c = ol()) === n ? (k = i, i = n) : i = a = [
					a,
					o,
					s,
					c
				]);
				A = e, e = function(e, t) {
					return t.length > 0 ? {
						type: "bracketExpression",
						value: {
							type: "unions",
							values: [e, ...t.map((e) => e[3])]
						}
					} : {
						type: e.type === "numericLiteral" || e.type === "stringLiteral" || e.type === "identifier" ? "bracketMember" : "bracketExpression",
						value: e
					};
				}(t, r);
			} else k = e, e = n;
			return e;
		}()) === n ? (k = e, e = n) : (K(), lu() === n ? (k = e, e = n) : (A = e, e = t))), e;
	}
	function lc() {
		let e, t, r, i, a, o, s, c, l = k * 91 + 10, u = P.get(l);
		if (u) return k = u.nextPos, u.result;
		if (e = k, (t = uc()) !== n) {
			for (r = [], i = k, a = K(), (o = ru()) === n ? (k = i, i = n) : (s = K(), (c = uc()) === n ? (k = i, i = n) : i = a = [
				a,
				o,
				s,
				c
			]); i !== n;) r.push(i), i = k, a = K(), (o = ru()) === n ? (k = i, i = n) : (s = K(), (c = uc()) === n ? (k = i, i = n) : i = a = [
				a,
				o,
				s,
				c
			]);
			A = e, e = function(e, t) {
				return ep(e, t, (e, t) => ({
					type: "logicalExpression",
					operator: "or",
					left: e,
					right: t[3]
				}));
			}(t, r);
		} else k = e, e = n;
		return P.set(l, {
			nextPos: k,
			result: e
		}), e;
	}
	function uc() {
		let e, t, r, i, a, o, s, c;
		if (e = k, (t = dc()) !== n) {
			for (r = [], i = k, a = K(), (o = nu()) === n ? (k = i, i = n) : (s = K(), (c = dc()) === n ? (k = i, i = n) : i = a = [
				a,
				o,
				s,
				c
			]); i !== n;) r.push(i), i = k, a = K(), (o = nu()) === n ? (k = i, i = n) : (s = K(), (c = dc()) === n ? (k = i, i = n) : i = a = [
				a,
				o,
				s,
				c
			]);
			A = e, e = function(e, t) {
				return ep(e, t, (e, t) => ({
					type: "logicalExpression",
					operator: "and",
					left: e,
					right: t[3]
				}));
			}(t, r);
		} else k = e, e = n;
		return e;
	}
	function dc() {
		let t, r, i;
		return t = k, iu() === n ? (k = t, t = n) : (K(), (r = ed()) === n ? (k = t, t = n) : (K(), (i = lc()) === n ? (k = t, t = n) : (K(), td() === n ? (k = t, t = n) : (A = t, t = function(e) {
			return {
				type: "notExpression",
				value: e
			};
		}(i))))), t === n && (t = k, iu() === n ? (k = t, t = n) : (K(), (r = el()) === n ? (k = t, t = n) : (A = t, t = function(e) {
			return {
				type: "notExpression",
				value: e
			};
		}(r))), t === n && (t = function() {
			let t, r, i, a, o;
			return t = k, (r = W()) === n ? (k = t, t = n) : (i = k, a = K(), (o = function() {
				let t, r, i;
				return t = k, (r = function() {
					let t, r;
					return t = k, (r = function() {
						let t;
						return e.substr(k, 2) === "==" ? (t = "==", k += 2) : (t = n, N === 0 && V(rr)), t;
					}()) !== n && (A = t, r = "eq"), (t = r) === n && (t = k, (r = function() {
						let t;
						return e.substr(k, 2) === "!=" ? (t = "!=", k += 2) : (t = n, N === 0 && V(ir)), t;
					}()) !== n && (A = t, r = "ne"), (t = r) === n && (t = k, (r = function() {
						let t;
						return e.substr(k, 2) === "<=" ? (t = "<=", k += 2) : (t = n, N === 0 && V(sr)), t;
					}()) !== n && (A = t, r = "le"), (t = r) === n && (t = k, (r = function() {
						let t;
						return e.charCodeAt(k) === 60 ? (t = "<", k++) : (t = n, N === 0 && V(cr)), t;
					}()) !== n && (A = t, r = "lt"), (t = r) === n && (t = k, (r = function() {
						let t;
						return e.substr(k, 2) === ">=" ? (t = ">=", k += 2) : (t = n, N === 0 && V(ar)), t;
					}()) !== n && (A = t, r = "ge"), (t = r) === n && (t = k, (r = function() {
						let t;
						return e.charCodeAt(k) === 62 ? (t = ">", k++) : (t = n, N === 0 && V(or)), t;
					}()) !== n && (A = t, r = "gt"), (t = r) === n && (t = k, (r = function() {
						let t, r, i, a;
						return t = k, e.substr(k, 2) === "in" ? (r = "in", k += 2) : (r = n, N === 0 && V(ur)), r === n ? (k = t, t = n) : (i = k, N++, a = G(), N--, a === n ? i = void 0 : (k = i, i = n), i === n ? (k = t, t = n) : t = r = [r, i]), t;
					}()) !== n && (A = t, r = "in"), (t = r) === n && (t = k, (r = function() {
						let t, r, i, a;
						return t = k, e.substr(k, 3) === "nin" ? (r = "nin", k += 3) : (r = n, N === 0 && V(dr)), r === n ? (k = t, t = n) : (i = k, N++, a = G(), N--, a === n ? i = void 0 : (k = i, i = n), i === n ? (k = t, t = n) : t = r = [r, i]), t;
					}()) !== n && (A = t, r = "nin"), (t = r) === n && (t = k, (r = function() {
						let t, r, i, a;
						return t = k, e.substr(k, 8) === d ? (r = d, k += 8) : (r = n, N === 0 && V(ei)), r === n ? (k = t, t = n) : (i = k, N++, a = G(), N--, a === n ? i = void 0 : (k = i, i = n), i === n ? (k = t, t = n) : t = r = [r, i]), t;
					}()) !== n && (A = t, r = "subsetof"), (t = r) === n && (t = k, (r = function() {
						let t, r, i, a;
						return t = k, e.substr(k, 5) === f ? (r = f, k += 5) : (r = n, N === 0 && V(ti)), r === n ? (k = t, t = n) : (i = k, N++, a = G(), N--, a === n ? i = void 0 : (k = i, i = n), i === n ? (k = t, t = n) : t = r = [r, i]), t;
					}()) !== n && (A = t, r = "anyof"), (t = r) === n && (t = k, (r = function() {
						let t, r, i, a;
						return t = k, e.substr(k, 6) === p ? (r = p, k += 6) : (r = n, N === 0 && V(ni)), r === n ? (k = t, t = n) : (i = k, N++, a = G(), N--, a === n ? i = void 0 : (k = i, i = n), i === n ? (k = t, t = n) : t = r = [r, i]), t;
					}()) !== n && (A = t, r = "noneof"), (t = r) === n && (t = k, (r = function() {
						let t, r, i, a;
						return t = k, e.substr(k, 6) === m ? (r = m, k += 6) : (r = n, N === 0 && V(D)), r === n ? (k = t, t = n) : (i = k, N++, a = G(), N--, a === n ? i = void 0 : (k = i, i = n), i === n ? (k = t, t = n) : t = r = [r, i]), t;
					}()) !== n && (A = t, r = "sizeof"), (t = r) === n && (t = k, (r = function() {
						let t, r, i, a;
						return t = k, e.substr(k, 4) === ee ? (r = ee, k += 4) : (r = n, N === 0 && V(ri)), r === n ? (k = t, t = n) : (i = k, N++, a = G(), N--, a === n ? i = void 0 : (k = i, i = n), i === n ? (k = t, t = n) : t = r = [r, i]), t;
					}()) !== n && (A = t, r = "size"), t = r)))))))))))), t;
				}()) === n ? (k = t, t = n) : (K(), (i = W()) === n ? (k = t, t = n) : (A = t, t = function(e, t) {
					return {
						operator: e,
						right: t
					};
				}(r, i))), t === n && (t = k, (r = function() {
					let t;
					return e.substr(k, 2) === "=~" ? (t = "=~", k += 2) : (t = n, N === 0 && V(lr)), t;
				}()) === n ? (k = t, t = n) : (K(), (i = function() {
					let t, r, i;
					return t = k, (r = function() {
						let t, r, i, a, o, s;
						if (N++, t = k, e.charCodeAt(k) === 47 ? (r = "/", k++) : (r = n, N === 0 && V(oa)), r !== n) {
							for (i = [], a = e.charAt(k), se.test(a) ? k++ : (a = n, N === 0 && V(sa)), a === n && (a = k, e.charCodeAt(k) === 92 ? (o = "\\", k++) : (o = n, N === 0 && V(ca)), o === n ? (k = a, a = n) : (e.length > k ? (s = e.charAt(k), k++) : (s = n, N === 0 && V(la)), s === n ? (k = a, a = n) : a = o = [o, s])); a !== n;) i.push(a), a = e.charAt(k), se.test(a) ? k++ : (a = n, N === 0 && V(sa)), a === n && (a = k, e.charCodeAt(k) === 92 ? (o = "\\", k++) : (o = n, N === 0 && V(ca)), o === n ? (k = a, a = n) : (e.length > k ? (s = e.charAt(k), k++) : (s = n, N === 0 && V(la)), s === n ? (k = a, a = n) : a = o = [o, s]));
							e.charCodeAt(k) === 47 ? (a = "/", k++) : (a = n, N === 0 && V(oa)), a === n ? (k = t, t = n) : (A = t, t = tc(i));
						} else k = t, t = n;
						return N--, t === n && (r = n, N === 0 && V(aa)), t;
					}()) === n ? (k = t, t = n) : (i = function() {
						let t, r, i;
						for (t = k, r = [], i = e.charAt(k), ce.test(i) ? k++ : (i = n, N === 0 && V(ua)); i !== n;) r.push(i), i = e.charAt(k), ce.test(i) ? k++ : (i = n, N === 0 && V(ua));
						return A = t, t = r = nc(r);
					}(), A = t, t = function(e, t) {
						return {
							type: "value",
							subtype: "regex",
							value: e,
							opts: t || ""
						};
					}(r, i)), t;
				}()) === n ? (k = t, t = n) : (A = t, t = function(e) {
					return {
						operator: "reg",
						right: e
					};
				}(i))), t === n && (t = k, (r = function() {
					let t, r, i, a;
					return t = k, e.substr(k, 5) === h ? (r = h, k += 5) : (r = n, N === 0 && V(ii)), r === n ? (k = t, t = n) : (i = k, N++, a = G(), N--, a === n ? i = void 0 : (k = i, i = n), i === n ? (k = t, t = n) : t = r = [r, i]), t;
				}()) !== n && (A = t, r = { operator: "empty" }), t = r)), t;
			}()) === n ? (k = i, i = n) : i = a = [a, o], i === n && (i = null), A = k, a = function(e, t) {
				return t !== null || e.type === "root" || e.type === "current" || e.type === "functionCall" || e.type === "value" && (e.subtype === "boolean" || e.subtype === "null");
			}(r, i), (a = a ? void 0 : n) === n ? (k = t, t = n) : (A = t, t = function(e, t) {
				if (t === null) return e;
				let n = t[1];
				return n.operator === "reg" ? {
					type: "comparator",
					operator: "reg",
					left: e,
					right: n.right
				} : n.operator === "empty" ? {
					type: "comparator",
					operator: "empty",
					left: e,
					right: null
				} : {
					type: "comparator",
					operator: n.operator,
					left: e,
					right: n.right
				};
			}(r, i))), t === n && (t = el()), t;
		}())), t;
	}
	function el() {
		let e, t, r;
		return e = k, (t = ed()) === n ? (k = e, e = n) : (K(), (r = lc()) === n ? (k = e, e = n) : (K(), td() === n ? (k = e, e = n) : (A = e, e = function(e) {
			return {
				type: "groupExpression",
				value: e
			};
		}(r)))), e === n && (e = tl()) === n && (e = al()) === n && (e = k, (t = au()) !== n && (A = e, t = {
			type: "value",
			value: !0,
			subtype: "boolean"
		}), (e = t) === n && (e = k, (t = ou()) !== n && (A = e, t = {
			type: "value",
			value: !1,
			subtype: "boolean"
		}), (e = t) === n && (e = k, (t = su()) !== n && (A = e, t = {
			type: "value",
			value: null,
			subtype: "null"
		}), e = t))), e;
	}
	function tl() {
		let t, r, i;
		return t = k, (r = function() {
			let t, r;
			return t = k, e.substr(k, 6) === o ? (r = o, k += 6) : (r = n, N === 0 && V(ct)), r !== n && (A = t, r = "length"), (t = r) === n && (t = k, e.substr(k, 5) === s ? (r = s, k += 5) : (r = n, N === 0 && V(w)), r !== n && (A = t, r = "count"), (t = r) === n && (t = k, e.substr(k, 5) === c ? (r = c, k += 5) : (r = n, N === 0 && V(lt)), r !== n && (A = t, r = "match"), (t = r) === n && (t = k, e.substr(k, 6) === l ? (r = l, k += 6) : (r = n, N === 0 && V(ut)), r !== n && (A = t, r = "search"), (t = r) === n && (t = k, e.substr(k, 5) === u ? (r = u, k += 5) : (r = n, N === 0 && V(dt)), r !== n && (A = t, r = "value"), t = r)))), t;
		}()) === n || ed() === n ? (k = t, t = n) : (K(), (i = function() {
			let e, t, r, i, a, o, s, c;
			if (e = k, (t = nl()) !== n) {
				for (r = [], i = k, a = K(), (o = du()) === n ? (k = i, i = n) : (s = K(), (c = nl()) === n ? (k = i, i = n) : i = a = [
					a,
					o,
					s,
					c
				]); i !== n;) r.push(i), i = k, a = K(), (o = du()) === n ? (k = i, i = n) : (s = K(), (c = nl()) === n ? (k = i, i = n) : i = a = [
					a,
					o,
					s,
					c
				]);
				A = e, e = function(e, t) {
					return [e, ...t.map((e) => e[3])];
				}(t, r);
			} else k = e, e = n;
			return e;
		}()) === n && (i = null), K(), td() === n ? (k = t, t = n) : (A = t, t = function(e, t) {
			return {
				type: "functionCall",
				name: e,
				args: t || []
			};
		}(r, i))), t;
	}
	function nl() {
		let e;
		return (e = W()) === n && (e = cl()), e;
	}
	function W() {
		let t, r, i, a, o, s, c, l, u = k * 91 + 21, d = P.get(u);
		if (d) return k = d.nextPos, d.result;
		if (t = k, (r = rl()) !== n) {
			for (i = [], a = k, o = K(), s = e.charAt(k), v.test(s) ? k++ : (s = n, N === 0 && V(T)), s === n ? (k = a, a = n) : (c = K(), (l = rl()) === n ? (k = a, a = n) : a = o = [
				o,
				s,
				c,
				l
			]); a !== n;) i.push(a), a = k, o = K(), s = e.charAt(k), v.test(s) ? k++ : (s = n, N === 0 && V(T)), s === n ? (k = a, a = n) : (c = K(), (l = rl()) === n ? (k = a, a = n) : a = o = [
				o,
				s,
				c,
				l
			]);
			A = t, t = function(e, t) {
				return t.length === 0 ? e : ep(e, t, (e, t) => ({
					type: "operation",
					operator: t[1] === "+" ? "plus" : "minus",
					left: e,
					right: t[3]
				}));
			}(r, i);
		} else k = t, t = n;
		return P.set(u, {
			nextPos: k,
			result: t
		}), t;
	}
	function rl() {
		let t, r, i, a, o, s, c, l;
		if (t = k, (r = il()) !== n) {
			for (i = [], a = k, o = K(), s = e.charAt(k), y.test(s) ? k++ : (s = n, N === 0 && V(E)), s === n ? (k = a, a = n) : (c = K(), (l = il()) === n ? (k = a, a = n) : a = o = [
				o,
				s,
				c,
				l
			]); a !== n;) i.push(a), a = k, o = K(), s = e.charAt(k), y.test(s) ? k++ : (s = n, N === 0 && V(E)), s === n ? (k = a, a = n) : (c = K(), (l = il()) === n ? (k = a, a = n) : a = o = [
				o,
				s,
				c,
				l
			]);
			A = t, t = function(e, t) {
				return t.length === 0 ? e : ep(e, t, (e, t) => ({
					type: "operation",
					operator: t[1] === "*" ? "multi" : "div",
					left: e,
					right: t[3]
				}));
			}(r, i);
		} else k = t, t = n;
		return t;
	}
	function il() {
		let e, t;
		return e = k, ed() === n ? (k = e, e = n) : (K(), (t = W()) === n ? (k = e, e = n) : (K(), td() === n ? (k = e, e = n) : (A = e, e = function(e) {
			return {
				type: "groupOperation",
				value: e
			};
		}(t)))), e === n && (e = tl()) === n && (e = sl()) === n && (e = al()), e;
	}
	function al() {
		let t, r;
		return t = k, eu() === n || (r = H()) === n ? (k = t, t = n) : (A = t, t = function(e) {
			return {
				type: "root",
				next: df(e)
			};
		}(r)), t === n && (t = k, function() {
			let t;
			return e.charCodeAt(k) === 64 ? (t = "@", k++) : (t = n, N === 0 && V(cn)), t;
		}() === n || (r = H()) === n ? (k = t, t = n) : (A = t, t = function(e) {
			return {
				type: "current",
				next: df(e)
			};
		}(r))), t;
	}
	function ol() {
		let t, r;
		return (t = function() {
			let t, r, i, a, o, s, c;
			return t = k, nd() === n ? (k = t, t = n) : (K(), (r = ed()) === n ? (k = t, t = n) : (K(), (i = lc()) === n ? (k = t, t = n) : (K(), td() === n ? (k = t, t = n) : (a = k, N++, o = k, s = K(), c = e.charAt(k), ne.test(c) ? k++ : (c = n, N === 0 && V(C)), c === n ? (k = o, o = n) : o = s = [s, c], N--, o === n ? a = n : (k = a, a = void 0), a === n ? (k = t, t = n) : (A = t, t = function(e) {
				return {
					type: "filterExpression",
					value: e
				};
			}(i)))))), t === n && (t = k, nd() === n ? (k = t, t = n) : (K(), (r = lc()) === n ? (k = t, t = n) : (A = t, t = function(e) {
				return {
					type: "filterExpression",
					value: e
				};
			}(r)))), t;
		}()) === n && (t = function() {
			let e, t, r, i, a, o, s, c, l;
			return t = e = k, (r = ad()) === n ? (k = t, t = n) : (i = K(), t = r = [r, i]), t === n && (t = null), (r = uu()) === n ? (k = e, e = n) : (i = K(), a = k, (o = ad()) === n ? (k = a, a = n) : (s = K(), a = o = [o, s]), a === n && (a = null), o = k, (s = uu()) === n ? (k = o, o = n) : (c = K(), (l = ad()) === n && (l = null), o = s = [
				s,
				c,
				l
			]), o === n && (o = null), A = e, e = function(e, t, n) {
				return {
					type: "slices",
					start: e === null ? null : e[0],
					end: t === null ? null : t[0],
					step: n ? n[2] === null ? null : n[2] : null
				};
			}(t, a, o)), e;
		}()) === n && (t = k, (r = tu()) !== n && (A = t, r = { type: "wildcard" }), (t = r) === n && (t = k, (r = ad()) !== n && (A = t, r = function(e) {
			return {
				type: "numericLiteral",
				value: e
			};
		}(r)), (t = r) === n && (t = k, (r = od()) !== n && (A = t, r = function(e) {
			return {
				type: "stringLiteral",
				value: q(e)
			};
		}(r)), (t = r) === n && (t = k, (r = function() {
			let t, r, i, a, o, s;
			if (i = r = t = k, a = e.charAt(k), re.test(a) ? k++ : (a = n, N === 0 && V(tn)), a !== n) {
				for (o = [], s = ul(); s !== n;) o.push(s), s = ul();
				i = a = [a, o];
			} else k = i, i = n;
			if ((r = i === n ? i : e.substring(r, k)) !== n && (A = t, r = function(e) {
				return q(e);
			}(r)), (t = r) === n) {
				if (r = t = k, i = [], a = e.charAt(k), ie.test(a) ? k++ : (a = n, N === 0 && V(nn)), a !== n) for (; a !== n;) i.push(a), a = e.charAt(k), ie.test(a) ? k++ : (a = n, N === 0 && V(nn));
				else i = n;
				(r = i === n ? i : e.substring(r, k)) !== n && (A = t, r = function(e) {
					return q(e);
				}(r)), (t = r) === n && (t = k, (r = au()) !== n && (A = t, r = "true"), (t = r) === n && (t = k, (r = ou()) !== n && (A = t, r = "false"), (t = r) === n && (t = k, (r = su()) !== n && (A = t, r = "null"), t = r)));
			}
			return t;
		}()) !== n && (A = t, r = function(e) {
			return {
				type: "identifier",
				value: e
			};
		}(r)), t = r)))), t;
	}
	function sl() {
		let t, r;
		return t = k, (r = cl()) !== n && (A = t, r = function(e) {
			return {
				type: "value",
				subtype: "string",
				value: e
			};
		}(r)), (t = r) === n && (t = k, (r = function() {
			let t, r, i, a, o, s;
			if (N++, t = k, e.charCodeAt(k) === 45 ? (r = "-", k++) : (r = n, N === 0 && V(an)), r === n && (r = null), function() {
				let t, r, i, a;
				if (e.charCodeAt(k) === 48 ? (t = "0", k++) : (t = n, N === 0 && V(io)), t === n) {
					if (t = k, r = e.charAt(k), et.test(r) ? k++ : (r = n, N === 0 && V(O)), r !== n) {
						for (i = [], a = e.charAt(k), b.test(a) ? k++ : (a = n, N === 0 && V(no)); a !== n;) i.push(a), a = e.charAt(k), b.test(a) ? k++ : (a = n, N === 0 && V(no));
						t = r = [r, i];
					} else k = t, t = n;
				}
				return t;
			}() !== n) {
				if (i = k, e.charCodeAt(k) === 46 ? (a = ".", k++) : (a = n, N === 0 && V(un)), a !== n) {
					if (o = [], s = e.charAt(k), b.test(s) ? k++ : (s = n, N === 0 && V(no)), s !== n) for (; s !== n;) o.push(s), s = e.charAt(k), b.test(s) ? k++ : (s = n, N === 0 && V(no));
					else o = n;
					o === n ? (k = i, i = n) : i = a = [a, o];
				} else k = i, i = n;
				i === n && (i = null), (a = function() {
					let t, r, i, a, o;
					if (t = k, r = e.charAt(k), tt.test(r) ? k++ : (r = n, N === 0 && V(oo)), r !== n) {
						if (i = e.charAt(k), v.test(i) ? k++ : (i = n, N === 0 && V(T)), i === n && (i = null), a = [], o = e.charAt(k), b.test(o) ? k++ : (o = n, N === 0 && V(no)), o !== n) for (; o !== n;) a.push(o), o = e.charAt(k), b.test(o) ? k++ : (o = n, N === 0 && V(no));
						else a = n;
						a === n ? (k = t, t = n) : t = r = [
							r,
							i,
							a
						];
					} else k = t, t = n;
					return t;
				}()) === n && (a = null), A = t, t = function(e, t) {
					let n = parseFloat(I());
					return !e && !t && (n < -0x1fffffffffffff || n > 0x1fffffffffffff) && ic("Integer out of I-JSON range [-(2^53)+1, (2^53)-1]"), n;
				}(i, a);
			} else k = t, t = n;
			return N--, t === n && (r = n, N === 0 && V(ro)), t;
		}()) !== n && (A = t, r = function(e) {
			return {
				type: "value",
				subtype: "number",
				value: e
			};
		}(r)), (t = r) === n && (t = function() {
			let t, r;
			return t = k, function() {
				let t;
				return e.charCodeAt(k) === 123 ? (t = "{", k++) : (t = n, N === 0 && V(ci)), t;
			}() === n ? (k = t, t = n) : (K(), (r = function() {
				let e, t, r, i, a, o, s, c;
				if (e = k, (t = ll()) !== n) {
					for (r = [], i = k, a = K(), (o = du()) === n ? (k = i, i = n) : (s = K(), (c = ll()) === n ? (k = i, i = n) : i = a = [
						a,
						o,
						s,
						c
					]); i !== n;) r.push(i), i = k, a = K(), (o = du()) === n ? (k = i, i = n) : (s = K(), (c = ll()) === n ? (k = i, i = n) : i = a = [
						a,
						o,
						s,
						c
					]);
					A = e, e = function(e, t) {
						return [e, ...t.map((e) => e[3])];
					}(t, r);
				} else k = e, e = n;
				return e;
			}()) === n && (r = null), K(), function() {
				let t;
				return e.charCodeAt(k) === 125 ? (t = "}", k++) : (t = n, N === 0 && V(li)), t;
			}() === n ? (k = t, t = n) : (A = t, t = function(e) {
				for (let [t] of e || []) q(t);
				return {
					type: "value",
					subtype: "object",
					value: Object.fromEntries(e || [])
				};
			}(r))), t;
		}()) === n && (t = function() {
			let e, t;
			return e = k, cu() === n ? (k = e, e = n) : (K(), (t = function() {
				let e, t, r, i, a, o, s, c;
				if (e = k, (t = sl()) !== n) {
					for (r = [], i = k, a = K(), (o = du()) === n ? (k = i, i = n) : (s = K(), (c = sl()) === n ? (k = i, i = n) : i = a = [
						a,
						o,
						s,
						c
					]); i !== n;) r.push(i), i = k, a = K(), (o = du()) === n ? (k = i, i = n) : (s = K(), (c = sl()) === n ? (k = i, i = n) : i = a = [
						a,
						o,
						s,
						c
					]);
					A = e, e = function(e, t) {
						return [e.value, ...t.map((e) => e[3].value)];
					}(t, r);
				} else k = e, e = n;
				return e;
			}()) === n && (t = null), K(), lu() === n ? (k = e, e = n) : (A = e, e = function(e) {
				return {
					type: "value",
					subtype: "array",
					value: e || []
				};
			}(t))), e;
		}()) === n && (t = k, (r = au()) !== n && (A = t, r = {
			type: "value",
			value: !0,
			subtype: "boolean"
		}), (t = r) === n && (t = k, (r = ou()) !== n && (A = t, r = {
			type: "value",
			value: !1,
			subtype: "boolean"
		}), (t = r) === n && (t = k, (r = su()) !== n && (A = t, r = {
			type: "value",
			value: null,
			subtype: "null"
		}), t = r)))), t;
	}
	function cl() {
		let e, t;
		return N++, e = k, (t = od()) !== n && (A = e, t = t), e = t, N--, e === n && (t = n, N === 0 && V(en)), e;
	}
	function ll() {
		let e, t, r;
		return e = k, (t = od()) === n ? (k = e, e = n) : (K(), uu() === n ? (k = e, e = n) : (K(), (r = sl()) === n ? (k = e, e = n) : (A = e, e = function(e, t) {
			return [e, t.value];
		}(t, r)))), e;
	}
	function ul() {
		let t, r, i, a;
		return t = e.charAt(k), ae.test(t) ? k++ : (t = n, N === 0 && V(rn)), t === n && (t = k, e.charCodeAt(k) === 45 ? (r = "-", k++) : (r = n, N === 0 && V(an)), r === n ? (k = t, t = n) : (i = k, N++, a = e.charAt(k), oe.test(a) ? k++ : (a = n, N === 0 && V(on)), N--, a === n ? i = void 0 : (k = i, i = n), i === n ? (k = t, t = n) : t = r = [r, i])), t;
	}
	function dl() {
		let t, r;
		return t = k, (r = function() {
			let t, r, i, a, o;
			if (r = t = k, (i = rd()) !== n) {
				for (a = [], o = id(); o !== n;) a.push(o), o = id();
				r = i = [i, a];
			} else k = r, r = n;
			return t = r === n ? r : e.substring(t, k);
		}()) !== n && (A = t, r = function(e) {
			return q(e);
		}(r)), (t = r) === n && (t = k, (r = au()) !== n && (A = t, r = "true"), (t = r) === n && (t = k, (r = ou()) !== n && (A = t, r = "false"), (t = r) === n && (t = k, (r = su()) !== n && (A = t, r = "null"), t = r))), t;
	}
	function eu() {
		let t;
		return e.charCodeAt(k) === 36 ? (t = "$", k++) : (t = n, N === 0 && V(sn)), t;
	}
	function tu() {
		let t;
		return e.charCodeAt(k) === 42 ? (t = "*", k++) : (t = n, N === 0 && V(dn)), t;
	}
	function nu() {
		let t;
		return e.substr(k, 2) === "&&" ? (t = "&&", k += 2) : (t = n, N === 0 && V(er)), t;
	}
	function ru() {
		let t;
		return e.substr(k, 2) === "||" ? (t = "||", k += 2) : (t = n, N === 0 && V(tr)), t;
	}
	function iu() {
		let t;
		return e.charCodeAt(k) === 33 ? (t = "!", k++) : (t = n, N === 0 && V(nr)), t;
	}
	function au() {
		let t, r, i, a;
		return t = k, e.substr(k, 4) === g ? (r = g, k += 4) : (r = n, N === 0 && V(ai)), r === n ? (k = t, t = n) : (i = k, N++, a = G(), N--, a === n ? i = void 0 : (k = i, i = n), i === n ? (k = t, t = n) : t = r = [r, i]), t;
	}
	function ou() {
		let t, r, i, a;
		return t = k, e.substr(k, 5) === te ? (r = te, k += 5) : (r = n, N === 0 && V(oi)), r === n ? (k = t, t = n) : (i = k, N++, a = G(), N--, a === n ? i = void 0 : (k = i, i = n), i === n ? (k = t, t = n) : t = r = [r, i]), t;
	}
	function su() {
		let t, r, i, a;
		return t = k, e.substr(k, 4) === _ ? (r = _, k += 4) : (r = n, N === 0 && V(si)), r === n ? (k = t, t = n) : (i = k, N++, a = G(), N--, a === n ? i = void 0 : (k = i, i = n), i === n ? (k = t, t = n) : t = r = [r, i]), t;
	}
	function cu() {
		let t;
		return e.charCodeAt(k) === 91 ? (t = "[", k++) : (t = n, N === 0 && V(ui)), t;
	}
	function lu() {
		let t;
		return e.charCodeAt(k) === 93 ? (t = "]", k++) : (t = n, N === 0 && V(di)), t;
	}
	function uu() {
		let t;
		return e.charCodeAt(k) === 58 ? (t = ":", k++) : (t = n, N === 0 && V(ea)), t;
	}
	function du() {
		let t;
		return e.charCodeAt(k) === 44 ? (t = ",", k++) : (t = n, N === 0 && V(ta)), t;
	}
	function ed() {
		let t;
		return e.charCodeAt(k) === 40 ? (t = "(", k++) : (t = n, N === 0 && V(na)), t;
	}
	function td() {
		let t;
		return e.charCodeAt(k) === 41 ? (t = ")", k++) : (t = n, N === 0 && V(ra)), t;
	}
	function nd() {
		let t;
		return e.charCodeAt(k) === 63 ? (t = "?", k++) : (t = n, N === 0 && V(ia)), t;
	}
	function rd() {
		let t, r, i;
		return t = e.charAt(k), le.test(t) ? k++ : (t = n, N === 0 && V(da)), t === n && (t = k, r = e.charAt(k), ue.test(r) ? k++ : (r = n, N === 0 && V(eo)), r === n ? (k = t, t = n) : (i = e.charAt(k), de.test(i) ? k++ : (i = n, N === 0 && V(to)), i === n ? (k = t, t = n) : t = r = [r, i])), t;
	}
	function id() {
		let t;
		return (t = rd()) === n && (t = e.charAt(k), b.test(t) ? k++ : (t = n, N === 0 && V(no))), t;
	}
	function ad() {
		let t, r, i, a, o, s;
		if (N++, t = k, e.charCodeAt(k) === 48 ? (r = "0", k++) : (r = n, N === 0 && V(io)), r === n) {
			if (r = k, e.charCodeAt(k) === 45 ? (i = "-", k++) : (i = n, N === 0 && V(an)), i === n && (i = null), a = e.charAt(k), et.test(a) ? k++ : (a = n, N === 0 && V(O)), a !== n) {
				for (o = [], s = e.charAt(k), b.test(s) ? k++ : (s = n, N === 0 && V(no)); s !== n;) o.push(s), s = e.charAt(k), b.test(s) ? k++ : (s = n, N === 0 && V(no));
				r = i = [
					i,
					a,
					o
				];
			} else k = r, r = n;
		}
		return r !== n && (A = t, r = function() {
			let e = parseInt(I(), 10);
			return (e < -0x1fffffffffffff || e > 0x1fffffffffffff) && ic("Integer out of I-JSON range [-(2^53)+1, (2^53)-1]"), e;
		}()), t = r, N--, t === n && (r = n, N === 0 && V(ao)), t;
	}
	function od() {
		let t, r, i, a;
		if (N++, t = k, e.charCodeAt(k) === 34 ? (r = "\"", k++) : (r = n, N === 0 && V(so)), r !== n) {
			for (i = [], a = sd(); a !== n;) i.push(a), a = sd();
			e.charCodeAt(k) === 34 ? (a = "\"", k++) : (a = n, N === 0 && V(so)), a === n ? (k = t, t = n) : (A = t, t = i.join(""));
		} else k = t, t = n;
		if (t === n) {
			if (t = k, e.charCodeAt(k) === 39 ? (r = "'", k++) : (r = n, N === 0 && V(co)), r !== n) {
				for (i = [], a = cd(); a !== n;) i.push(a), a = cd();
				e.charCodeAt(k) === 39 ? (a = "'", k++) : (a = n, N === 0 && V(co)), a === n ? (k = t, t = n) : (A = t, t = i.join(""));
			} else k = t, t = n;
		}
		return N--, t === n && (r = n, N === 0 && V(en)), t;
	}
	function sd() {
		let t, r, i;
		return r = t = k, N++, i = e.charAt(k), x.test(i) ? k++ : (i = n, N === 0 && V(lo)), N--, i === n ? r = void 0 : (k = r, r = n), r === n || (i = ld()) === n ? (k = t, t = n) : (A = t, t = i), t === n && (t = k, e.charCodeAt(k) === 92 ? (r = "\\", k++) : (r = n, N === 0 && V(ca)), r === n ? (k = t, t = n) : (e.charCodeAt(k) === 34 ? (i = "\"", k++) : (i = n, N === 0 && V(so)), i === n ? (k = t, t = n) : (A = t, t = "\"")), t === n && (t = k, e.charCodeAt(k) === 92 ? (r = "\\", k++) : (r = n, N === 0 && V(ca)), r === n || (i = ud()) === n ? (k = t, t = n) : (A = t, t = i))), t;
	}
	function cd() {
		let t, r, i;
		return r = t = k, N++, i = e.charAt(k), nt.test(i) ? k++ : (i = n, N === 0 && V(uo)), N--, i === n ? r = void 0 : (k = r, r = n), r === n || (i = ld()) === n ? (k = t, t = n) : (A = t, t = i), t === n && (t = k, e.charCodeAt(k) === 92 ? (r = "\\", k++) : (r = n, N === 0 && V(ca)), r === n ? (k = t, t = n) : (e.charCodeAt(k) === 39 ? (i = "'", k++) : (i = n, N === 0 && V(co)), i === n ? (k = t, t = n) : (A = t, t = "'")), t === n && (t = k, e.charCodeAt(k) === 92 ? (r = "\\", k++) : (r = n, N === 0 && V(ca)), r === n || (i = ud()) === n ? (k = t, t = n) : (A = t, t = i))), t;
	}
	function ld() {
		let t, r, i, a;
		return t = e.charAt(k), rt.test(t) ? k++ : (t = n, N === 0 && V(es)), t === n && (r = t = k, i = e.charAt(k), ue.test(i) ? k++ : (i = n, N === 0 && V(eo)), i === n ? (k = r, r = n) : (a = e.charAt(k), de.test(a) ? k++ : (a = n, N === 0 && V(to)), a === n ? (k = r, r = n) : r = i = [i, a]), t = r === n ? r : e.substring(t, k)), t;
	}
	function ud() {
		let t, r, i, a, o, s, c, l, u, d;
		return t = k, e.charCodeAt(k) === 92 ? (r = "\\", k++) : (r = n, N === 0 && V(ca)), r !== n && (A = t, r = "\\"), (t = r) === n && (t = k, e.charCodeAt(k) === 47 ? (r = "/", k++) : (r = n, N === 0 && V(oa)), r !== n && (A = t, r = "/"), (t = r) === n && (t = k, e.charCodeAt(k) === 98 ? (r = "b", k++) : (r = n, N === 0 && V(ts)), r !== n && (A = t, r = "\b"), (t = r) === n && (t = k, e.charCodeAt(k) === 102 ? (r = "f", k++) : (r = n, N === 0 && V(ns)), r !== n && (A = t, r = "\f"), (t = r) === n && (t = k, e.charCodeAt(k) === 110 ? (r = "n", k++) : (r = n, N === 0 && V(rs)), r !== n && (A = t, r = "\n"), (t = r) === n && (t = k, e.charCodeAt(k) === 114 ? (r = "r", k++) : (r = n, N === 0 && V(is)), r !== n && (A = t, r = "\r"), (t = r) === n && (t = k, e.charCodeAt(k) === 116 ? (r = "t", k++) : (r = n, N === 0 && V(as)), r !== n && (A = t, r = "	"), (t = r) === n && (t = k, e.charCodeAt(k) === 117 ? (r = "u", k++) : (r = n, N === 0 && V(os)), r === n ? (k = t, t = n) : (a = i = k, o = e.charAt(k), S.test(o) ? k++ : (o = n, N === 0 && V(ss)), o === n ? (k = a, a = n) : (s = e.charAt(k), it.test(s) ? k++ : (s = n, N === 0 && V(cs)), s === n || (c = dd()) === n || (l = dd()) === n ? (k = a, a = n) : a = o = [
			o,
			s,
			c,
			l
		]), (i = a === n ? a : e.substring(i, k)) === n ? (k = t, t = n) : (e.substr(k, 2) === "\\u" ? (a = "\\u", k += 2) : (a = n, N === 0 && V(ls)), a === n ? (k = t, t = n) : (s = o = k, c = e.charAt(k), S.test(c) ? k++ : (c = n, N === 0 && V(ss)), c === n ? (k = s, s = n) : (l = e.charAt(k), at.test(l) ? k++ : (l = n, N === 0 && V(us)), l === n || (u = dd()) === n || (d = dd()) === n ? (k = s, s = n) : s = c = [
			c,
			l,
			u,
			d
		]), (o = s === n ? s : e.substring(o, k)) === n ? (k = t, t = n) : (A = t, t = function(e, t) {
			return String.fromCharCode(parseInt(e, 16), parseInt(t, 16));
		}(i, o))))), t === n && (t = k, e.charCodeAt(k) === 117 ? (r = "u", k++) : (r = n, N === 0 && V(os)), r === n ? (k = t, t = n) : (a = i = k, (o = dd()) === n || (s = dd()) === n || (c = dd()) === n || (l = dd()) === n ? (k = a, a = n) : a = o = [
			o,
			s,
			c,
			l
		], (i = a === n ? a : e.substring(i, k)) === n ? (k = t, t = n) : (A = k, a = function(e) {
			let t = parseInt(e, 16);
			return t >= 55296 && t <= 57343;
		}(i), (a = a ? n : void 0) === n ? (k = t, t = n) : (A = t, t = function(e) {
			return String.fromCharCode(parseInt(e, 16));
		}(i)))))))))))), t;
	}
	function dd() {
		let t;
		return t = e.charAt(k), ot.test(t) ? k++ : (t = n, N === 0 && V(ds)), t;
	}
	function G() {
		let t;
		return t = e.charAt(k), ae.test(t) ? k++ : (t = n, N === 0 && V(rn)), t;
	}
	function K() {
		let t, r;
		for (N++, t = [], r = e.charAt(k), st.test(r) ? k++ : (r = n, N === 0 && V(ec)); r !== n;) t.push(r), r = e.charAt(k), st.test(r) ? k++ : (r = n, N === 0 && V(ec));
		return N--, t;
	}
	function q(e) {
		return e.length > 1e3 && ic("Member name too long (maximum 1000 characters)"), e;
	}
	F = a();
	let J = F !== n && k === e.length;
	function Y() {
		throw F !== n && k < e.length && V({ type: "end" }), function(e, t, n) {
			return new tp(tp.buildMessage(e, t), e, t, n);
		}(M, j < e.length ? ac(j) : null, j < e.length ? B(j, j + 1) : B(j, j));
	}
	if (t.peg$library) return {
		peg$result: F,
		peg$currPos: k,
		peg$FAILED: n,
		peg$maxFailExpected: M,
		peg$maxFailPos: j,
		peg$success: J,
		peg$throw: J ? void 0 : Y
	};
	if (J) return F;
	Y();
}
var rp = /* @__PURE__ */ new Set([
	"eq",
	"ne",
	"lt",
	"le",
	"gt",
	"ge"
]), ip = {
	length: {
		args: ["value"],
		logical: !1
	},
	count: {
		args: ["nodes"],
		logical: !1
	},
	value: {
		args: ["nodes"],
		logical: !1
	},
	match: {
		args: ["value", "value"],
		logical: !0
	},
	search: {
		args: ["value", "value"],
		logical: !0
	}
}, ap = (e) => {
	throw new K(1, 1, e);
}, op = (e) => e.type === "root" || e.type === "current", sp = (e) => {
	for (let t = e.next; t; t = t.next) {
		let e = t.value;
		if (e.type !== "bracketMember" && (e.type !== "dot" || e.value.type === "wildcard")) return !1;
	}
	return !0;
}, cp = /* @__PURE__ */ new Set([
	"(",
	")",
	"*",
	"+",
	"-",
	".",
	"?",
	"[",
	"\\",
	"]",
	"^",
	"n",
	"r",
	"t",
	"{",
	"|",
	"}"
]), lp = /* @__PURE__ */ new Set(/* @__PURE__ */ "L.Ll.Lm.Lo.Lt.Lu.M.Mc.Me.Mn.N.Nd.Nl.No.P.Pc.Pd.Pe.Pf.Pi.Po.Ps.Z.Zl.Zp.Zs.S.Sc.Sk.Sm.So.C.Cc.Cf.Cn.Co".split(".")), up = (e) => e >= 55296 && e <= 56319, dp = (e) => e >= 56320 && e <= 57343, em = (e) => e !== void 0 && e >= "0" && e <= "9", tm = (e, t) => {
	let n = e.charCodeAt(t);
	return up(n) && dp(e.charCodeAt(t + 1)) ? {
		text: e.slice(t, t + 2),
		length: 2,
		code: (n - 55296) * 1024 + (e.charCodeAt(t + 1) - 56320) + 65536
	} : up(n) || dp(n) ? null : {
		text: e[t],
		length: 1,
		code: n
	};
}, nm = (e, t) => {
	let n = e[t + 1];
	return n === void 0 || !cp.has(n) ? null : n === "n" ? {
		text: "\\n",
		length: 2,
		code: 10
	} : n === "r" ? {
		text: "\\r",
		length: 2,
		code: 13
	} : n === "t" ? {
		text: "\\t",
		length: 2,
		code: 9
	} : {
		text: "\\" + n,
		length: 2,
		code: n.charCodeAt(0)
	};
}, rm = (e, t) => {
	if (e[t + 2] !== "{") return null;
	let n = e.indexOf("}", t + 3);
	if (n === -1 || n - (t + 3) > 2) return null;
	let r = e.slice(t + 3, n);
	return lp.has(r) ? {
		text: `\\${e[t + 1]}{${r}}`,
		length: n + 1 - t
	} : null;
}, im = (e, t) => {
	let n = e[t];
	return n === "\\" ? nm(e, t) : n === void 0 || n === "-" || n === "[" || n === "]" ? null : tm(e, t);
}, am = (e, t) => {
	let n = t + 1, r = "[";
	e[n] === "^" && (r += "^", n++);
	let i = !0;
	for (;;) {
		let a = e[n];
		if (a === void 0) return null;
		if (a === "]") return i ? null : {
			text: r + "]",
			length: n + 1 - t
		};
		if (a === "-") {
			if (!i && e[n + 1] !== "]") return null;
			r += "-", n++, i = !1;
			continue;
		}
		if (i = !1, a === "\\" && (e[n + 1] === "p" || e[n + 1] === "P")) {
			let t = rm(e, n);
			if (t === null) return null;
			r += t.text, n += t.length;
			continue;
		}
		let o = im(e, n);
		if (o === null) return null;
		if (n += o.length, e[n] === "-" && e[n + 1] !== "]") {
			let t = im(e, n + 1);
			if (t === null || t.code < o.code) return null;
			r += o.text + "-" + t.text, n += 1 + t.length;
		} else r += o.text;
	}
}, om = (e, t) => {
	let n = t + 1, r = n;
	for (; em(e[n]);) n++;
	if (n === r) return null;
	if (e[n] === ",") for (n++; em(e[n]);) n++;
	return e[n] === "}" ? {
		text: e.slice(t, n + 1),
		length: n + 1 - t
	} : null;
}, sm = (e) => {
	let t = "", n = 0, r = !1, i = 0;
	for (; i < e.length;) {
		let a = e[i];
		switch (a) {
			case "|":
				t += "|", r = !1, i++;
				continue;
			case "(":
				n++, t += "(", r = !1, i++;
				continue;
			case ")":
				if (n === 0) return null;
				n--, t += ")", r = !0, i++;
				continue;
			case "*":
			case "+":
			case "?":
				if (!r) return null;
				t += a, r = !1, i++;
				continue;
			case "{": {
				let n = r ? om(e, i) : null;
				if (n === null) return null;
				t += n.text, r = !1, i += n.length;
				continue;
			}
			case ".":
				t += ".", i++;
				break;
			case "[": {
				let n = am(e, i);
				if (n === null) return null;
				t += n.text, i += n.length;
				break;
			}
			case "\\":
				if (e[i + 1] === "p" || e[i + 1] === "P") {
					let n = rm(e, i);
					if (n === null) return null;
					t += n.text, i += n.length;
				} else {
					let n = nm(e, i);
					if (n === null) return null;
					t += n.text === "\\-" ? "-" : n.text, i += n.length;
				}
				break;
			case "]":
			case "}": return null;
			default: {
				let n = tm(e, i);
				if (n === null) return null;
				t += n.text, i += n.length;
			}
		}
		r = !0;
	}
	return n === 0 ? t : null;
}, cm = 1e3, lm = 1e3, um = 16, dm = /^[dgimsuy]*$/, eh = (e) => {
	let t = 0;
	for (let n = 0; n + 2 < e.length; n++) e[n] === "\\" && (e[n + 1] === "p" || e[n + 1] === "P") && e[n + 2] === "{" && t++;
	return t;
}, th = class extends Error {}, nh = 0, rh = 1, ih = 2, ah = 3, oh = 4, sh = 5, ch = ud(2, 31) - 1, lh = (e, t) => {
	let n = e.op.length, r = e.scratch ?? {
		clist: new Int32Array(n),
		nlist: new Int32Array(n),
		onList: new Int32Array(n),
		stack: new Int32Array(n),
		atomGen: new Int32Array(e.atoms.length),
		atomHit: new Uint8Array(e.atoms.length),
		gen: 0,
		step: 0
	};
	return e.scratch = void 0, (r.gen > ch - t - 2 || r.step > ch - t - 2) && (r.onList.fill(0), r.atomGen.fill(0), r.gen = 0, r.step = 0), r;
}, uh = /* @__PURE__ */ new Set([
	"^",
	"$",
	"\\",
	".",
	"*",
	"+",
	"?",
	"(",
	")",
	"[",
	"]",
	"{",
	"}",
	"|",
	"/"
]), dh = /^\{(\d+)(?:,(\d*))?\}/, eg = /^[0-9a-fA-F]{4}/, tg = /^\(\?([ims]*)(?:-([ims]*))?:/, ng = (e) => e === 10 || e === 13 || e === 8232 || e === 8233, rg = class {
	constructor(e, t, n, r = !1) {
		this.src = e, this.unicode = t, this.iregexp = r, this.i = 0, this.mods = {
			i: n.includes("i"),
			m: n.includes("m"),
			s: n.includes("s")
		};
	}
	atom(e, t) {
		return {
			t: "atom",
			src: e,
			literal: t,
			mods: this.mods
		};
	}
	parse() {
		let e = this.parseAlt();
		if (this.i < this.src.length) throw new th("unexpected character");
		return e;
	}
	parseAlt() {
		let e = [this.parseSeq()];
		for (; this.src[this.i] === "|";) this.i++, e.push(this.parseSeq());
		return e.length === 1 ? e[0] : {
			t: "alt",
			alts: e
		};
	}
	parseSeq() {
		let e = [];
		for (; this.i < this.src.length && this.src[this.i] !== "|" && this.src[this.i] !== ")";) e.push(this.parseTerm());
		return e.length === 1 ? e[0] : {
			t: "cat",
			items: e
		};
	}
	parseTerm() {
		let e = this.src[this.i];
		return e === "^" ? (this.i++, {
			t: "bol",
			multiline: this.mods.m
		}) : e === "$" ? (this.i++, {
			t: "eol",
			multiline: this.mods.m
		}) : this.parseQuantifier(this.parseAtom());
	}
	parseAtom() {
		let { src: e } = this, t = this.i, n = e[t];
		if (n === "(") {
			let n = this.mods;
			if (e[t + 1] === "?") {
				let r = tg.exec(e.slice(t, t + 12));
				if (!r) throw new th("lookaround or named group");
				let i = G({}, n);
				for (let e of r[1]) i[e] = !0;
				for (let e of r[2] ?? "") i[e] = !1;
				this.mods = i, this.i = t + r[0].length;
			} else this.i = t + 1;
			let r = this.parseAlt();
			if (e[this.i] !== ")") throw new th("unclosed group");
			return this.i++, this.mods = n, r;
		}
		if (n === "[") {
			let n = t + 1;
			for (e[n] === "^" && n++; n < e.length && e[n] !== "]";) n += e[n] === "\\" ? 2 : 1;
			if (n >= e.length) throw new th("unclosed class");
			return this.i = n + 1, this.atom(e.slice(t, this.i));
		}
		if (n === ".") return this.i++, this.atom(this.iregexp ? "[^\\n\\r]" : ".");
		if (n === "\\") return !this.unicode && e[t + 1] === "c" && !/[a-zA-Z]/.test(e[t + 2] ?? "") ? (this.i = t + 1, this.atom("\\\\", "\\")) : (this.i = t + this.escapeLength(t), this.atom(e.slice(t, this.i)));
		if (n === "*" || n === "+" || n === "?" || n === ")") throw new th("nothing to repeat");
		let r = e.codePointAt(t), i = this.unicode && r > 65535 ? String.fromCodePoint(r) : n;
		return this.i = t + i.length, this.atom(uh.has(i) ? `\\${i}` : i, i);
	}
	escapeLength(e) {
		let { src: t, unicode: n } = this, r = t[e + 1];
		if (r === void 0) throw new th("trailing backslash");
		if (r === "b" || r === "B") throw new th("word boundary");
		if (r >= "1" && r <= "9") throw new th("backreference");
		if (r === "0") {
			if (n) return 2;
			let r = 2;
			for (; r < 4 && /[0-7]/.test(t[e + r] ?? "");) r++;
			return r;
		}
		if (r === "c") return 3;
		if (r === "x" && /^[0-9a-fA-F]{2}/.test(t.slice(e + 2))) return 4;
		if (n && (r === "p" || r === "P" || r === "u") && t[e + 2] === "{") {
			let n = t.indexOf("}", e + 3);
			if (n === -1) throw new th("unclosed escape");
			return n - e + 1;
		}
		if (r === "u" && eg.test(t.slice(e + 2))) {
			let r = parseInt(t.slice(e + 2, e + 6), 16);
			if (n && r >= 55296 && r <= 56319 && t.slice(e + 6, e + 8) === "\\u") {
				let n = t.slice(e + 8, e + 12);
				if (eg.test(n) && parseInt(n, 16) >= 56320 && parseInt(n, 16) <= 57343) return 12;
			}
			return 6;
		}
		return 2;
	}
	parseQuantifier(e) {
		let { src: t } = this, n = t[this.i], r, i;
		if (n === "*") r = 0, i = 1e400, this.i++;
		else if (n === "+") r = 1, i = 1e400, this.i++;
		else if (n === "?") r = 0, i = 1, this.i++;
		else if (n === "{") {
			let n = dh.exec(t.slice(this.i));
			if (!n) return e;
			r = Number(n[1]), i = n[2] === void 0 ? r : n[2] === "" ? 1e400 : Number(n[2]), this.i += n[0].length;
		} else return e;
		if (t[this.i] === "?" && this.i++, r > cm || i !== 1e400 && i > cm) throw new th("repetition too large");
		return {
			t: "rep",
			node: e,
			min: r,
			max: i
		};
	}
}, ig = class {
	constructor(e) {
		this.unicode = e, this.op = [], this.x = [], this.y = [], this.atoms = [], this.atomIds = /* @__PURE__ */ new Map(), this.work = 0;
	}
	emit(e, t = 0, n = 0) {
		if (this.op.length >= cm) throw new th("pattern too large");
		return this.op.push(e), this.x.push(t), this.y.push(n), this.op.length - 1;
	}
	atomId(e) {
		let t = (e.mods.i ? "i" : "") + (e.mods.s ? "s" : "") + (this.unicode ? "u" : ""), n = `${t}/${e.src}`, r = this.atomIds.get(n);
		return r === void 0 && (r = this.atoms.length, this.atoms.push({
			re: RegExp(`^(?:${e.src})$`, t),
			literal: e.mods.i ? void 0 : e.literal
		}), this.atomIds.set(n, r)), r;
	}
	finish() {
		this.emit(sh);
	}
	compile(e) {
		if (++this.work > 4 * cm) throw new th("pattern too large");
		switch (e.t) {
			case "atom":
				this.emit(nh, this.atomId(e));
				return;
			case "bol":
				this.emit(ah, +!!e.multiline);
				return;
			case "eol":
				this.emit(oh, +!!e.multiline);
				return;
			case "cat":
				for (let t of e.items) this.compile(t);
				return;
			case "alt": {
				let t = [];
				for (let n = 0; n < e.alts.length - 1; n++) {
					let r = this.emit(rh);
					this.x[r] = r + 1, this.compile(e.alts[n]), t.push(this.emit(ih)), this.y[r] = this.op.length;
				}
				this.compile(e.alts[e.alts.length - 1]);
				for (let e of t) this.x[e] = this.op.length;
				return;
			}
			case "rep":
				for (let t = 0; t < e.min; t++) this.compile(e.node);
				if (e.max === 1e400) {
					let t = this.emit(rh);
					this.x[t] = t + 1, this.compile(e.node), this.emit(ih, t), this.y[t] = this.op.length;
				} else {
					let t = [];
					for (let n = e.min; n < e.max; n++) {
						let n = this.emit(rh);
						this.x[n] = n + 1, t.push(n), this.compile(e.node);
					}
					for (let e of t) this.y[e] = this.op.length;
				}
		}
	}
}, ag = (e, t, n) => {
	try {
		new RegExp(e, t);
		let r = t.includes("u"), i = new rg(e, r, t, n).parse(), a = new ig(r);
		return a.compile(i), a.finish(), {
			op: a.op,
			x: a.x,
			y: a.y,
			atoms: a.atoms,
			unicode: r,
			sticky: t.includes("y")
		};
	} catch (e) {
		if (e instanceof RangeError) throw e;
		return null;
	}
}, og = (e, t, n, r) => {
	let { op: i, x: a, y: o, atoms: s, unicode: c, sticky: l } = e, u = n.regexWork ?? n, { clist: d, nlist: f } = r, p = 0, m = 0, { onList: ee, stack: h, atomGen: g, atomHit: te } = r, _ = r.gen, ne = r.step;
	r.gen = _ + t.length + 2, r.step = ne + t.length + 2;
	let v = 0, y = !1, re = (e, n, r) => {
		let s = 0;
		h[s++] = r;
		let c = 0;
		for (; s > 0;) {
			let r = h[--s];
			if (ee[r] !== _) switch (ee[r] = _, ++c === 64 && (u(c), c = 0), i[r]) {
				case nh:
					e[n++] = r;
					break;
				case sh: return u(c), y = !0, n;
				case ih:
					h[s++] = a[r];
					break;
				case rh:
					h[s++] = o[r], h[s++] = a[r];
					break;
				case ah:
					(v === 0 || a[r] === 1 && ng(t.charCodeAt(v - 1))) && (h[s++] = r + 1);
					break;
				case oh: (v === t.length || a[r] === 1 && ng(t.charCodeAt(v))) && (h[s++] = r + 1);
			}
		}
		return u(c), n;
	};
	if (_++, p = re(d, 0, 0), y) return !0;
	for (; v < t.length;) {
		if (p === 0 && l) return !1;
		let e = (c ? t.codePointAt(v) : t.charCodeAt(v)) > 65535 ? 2 : 1, n = t.slice(v, v + e), r = ne + v + 1;
		_++, m = 0, v += e;
		for (let e = 0; e < p; e++) {
			let t = d[e], i = a[t];
			if (g[i] !== r) {
				g[i] = r;
				let e = s[i];
				te[i] = (e.literal === void 0 ? e.re.test(n) : e.literal === n) ? 1 : 0;
			}
			if (te[i] === 1 && (m = re(f, m, t + 1), y)) return !0;
		}
		if (!l && (m = re(f, m, 0), y)) return !0;
		let i = d;
		d = f, f = i, p = m;
	}
	return !1;
}, sg = (e, t, n) => {
	let r = lh(e, t.length);
	try {
		return og(e, t, n, r);
	} finally {
		e.scratch = r;
	}
}, cg = 256, lg = /* @__PURE__ */ new Map(), ug = 0, dg = (e, t, n, r, i = !1) => {
	if (e.length > lm || t.length > 7 || !dm.test(t)) return null;
	let a = `${t}/${+!!n}/${+!!i}`, o = lg.get(e)?.get(a);
	if (o !== void 0) return r(e.length), o;
	let s = Array.from(e).join(""), c = eh(s) > um ? null : ag(n ? `^(?:${s})$` : s, t, i);
	ug >= cg && (lg.clear(), ug = 0);
	let l = lg.get(s);
	return l === void 0 && lg.set(s, l = /* @__PURE__ */ new Map()), l.set(a, c), ug++, r(s.length + (c === null ? 0 : c.op.length)), c;
}, e_ = (e, t, n) => {
	var r;
	return (r = n.regexProgram) == null || r.call(n, e.op.length), sg(e, t, n);
}, t_ = class {
	constructor(e) {
		this.nodes = e;
	}
}, n_ = (e) => {
	let t = !1;
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		if (r === "\\" && n + 1 < e.length) {
			let r = e[n + 1];
			if ((r === "b" || r === "B") && !t) return !0;
			n++;
		} else r === "[" && !t ? t = !0 : r === "]" && t && (t = !1);
	}
	return !1;
}, r_ = (e) => {
	for (let t = 0; t < e.length; t++) {
		let n = e[t];
		if (n === "\\") {
			let n = e[t + 1];
			if (n >= "1" && n <= "9") return !1;
			t++;
		} else if (n === "(" && e[t + 1] === "?") {
			let n = e[t + 2];
			if (n === "=" || n === "!") return !1;
			if (n === "<") {
				let n = e[t + 3];
				if (n === "=" || n === "!" || /[a-zA-Z]/.test(n ?? "")) return !1;
			}
		}
	}
	return !n_(e);
}, i_ = 256, a_ = /* @__PURE__ */ new Map(), o_ = (e, t) => {
	let n = a_.get(e);
	return n === void 0 && (n = r_(e), a_.size >= i_ && a_.clear(), a_.set(Array.from(e).join(""), n)), t(e.length), n;
}, s_ = /* @__PURE__ */ new Map(), c_ = (e, t) => {
	let n = s_.get(e);
	return n === void 0 && ((n = sm(e)) !== null && (n = Array.from(n).join("")), s_.size >= i_ && s_.clear(), s_.set(Array.from(e).join(""), n)), t(e.length), n;
}, l_ = 256, u_ = (e, t, n, r, i, a, o = !1) => {
	let s = a === void 0 ? void 0 : i.regexSites, c = s?.get(a);
	if (c === void 0) {
		if (e.length > lm) c = null;
		else if (o) {
			let n = c_(e, i);
			c = n === null ? null : dg(n, t, r, i, !0);
		} else c = o_(e, i) ? dg(e, t, r, i) : null;
		s !== void 0 && (s.size >= l_ && s.clear(), s.set(a, c));
	}
	return c !== null && e_(c, n, i);
}, d_ = {
	length: (e, t) => {
		let n = e[0];
		if ($(n)) {
			t(n.length);
			let e = n.length;
			for (let t = 0; t < n.length - 1; t++) {
				let r = n.charCodeAt(t);
				if (r >= 55296 && r <= 56319) {
					let r = n.charCodeAt(t + 1);
					r >= 56320 && r <= 57343 && (e--, t++);
				}
			}
			return e;
		}
		if (Q(n)) return Z(n);
		if (cf(n)) {
			let e = af(n);
			return t(e.length), e.length;
		}
	},
	count: (e) => e[0].nodes.length,
	match: (e, t, n) => {
		let r = e[0], i = e[1];
		return !$(r) || !$(i) ? !1 : u_(i, "u", r, !0, t, n, !0);
	},
	search: (e, t, n) => {
		let r = e[0], i = e[1];
		return !$(r) || !$(i) ? !1 : u_(i, "u", r, !1, t, n, !0);
	},
	value: (e) => {
		let { nodes: t } = e[0];
		return t.length === 1 ? t[0] : void 0;
	}
}, e1 = (e, t, n = J) => e === void 0 && t === void 0 || ef(e, t, n), t1 = (e, t, n = J) => !ef(e, t, n), n1 = (e) => e >= 55296 && e <= 57343 ? e + 8192 : e >= 57344 ? e - 2048 : e, r1 = (e, t) => {
	let n = Math.min(e.length, t.length);
	for (let r = 0; r < n; r++) {
		let n = e.charCodeAt(r), i = t.charCodeAt(r);
		if (n !== i) return n1(n) - n1(i);
	}
	return e.length - t.length;
}, i1 = (e, t, n = J) => lf(e) && lf(t) ? e < t : $(e) && $(t) ? (n(Math.min(e.length, t.length)), r1(e, t) < 0) : !1, a1 = (e, t, n = J) => i1(e, t, n) || e1(e, t, n), o1 = (e, t, n = J) => lf(e) && lf(t) ? e > t : $(e) && $(t) ? (n(Math.min(e.length, t.length)), r1(e, t) > 0) : !1, s1 = (e, t, n = J) => o1(e, t, n) || e1(e, t, n), c1 = (e, t) => typeof e == "string" && typeof t == "string" && e.length === t.length ? e.length : 0, l1 = (e, t, n) => {
	let r = Z(e);
	for (let i = 0; i < r; i++) {
		let r = tf(e, i);
		if (n(1 + c1(r, t)), r === t || r !== r && t !== t) return i;
	}
	return -1;
}, u1 = (e) => typeof e == "number" ? "n" + String(e) : typeof e == "string" ? "s" + e : e, d1 = (e) => typeof e == "string" && e.length + 1 > nf, e0 = (e, t, n) => {
	let r = n?.get(e);
	if (r) return r;
	let i = {
		set: /* @__PURE__ */ new Set(),
		long: []
	}, a = Z(e);
	for (let n = 0; n < a; n++) {
		let r = tf(e, n);
		t(1 + (typeof r == "string" ? r.length : 0)), d1(r) ? i.long.push(r) : i.set.add(u1(r));
	}
	return n?.set(e, i), i;
}, t0 = ({ set: e, long: t }, n, r) => {
	if (d1(n)) {
		for (let e of t) if (r(1 + c1(e, n)), e === n) return !0;
		return !1;
	}
	return e.size === 0 ? (r(), !1) : (r(1 + (typeof n == "string" ? 2 * n.length : 0)), e.has(u1(n)));
}, n0 = (e, t, n) => {
	let r = Z(e);
	for (let i = 0; i < r; i++) if (n(), X(e, i) && t(e[i])) return !0;
	return !1;
}, r0 = {
	eq: e1,
	ne: t1,
	lt: i1,
	le: a1,
	gt: o1,
	ge: s1,
	in: (e, t, n = J) => Q(t) ? l1(t, e, n) !== -1 : !1,
	nin: (e, t, n = J) => Q(t) ? l1(t, e, n) === -1 : !1,
	subsetof: (e, t, n = J, r) => {
		if (!Q(e) || !Q(t)) return !1;
		let i = e0(t, n, r);
		return !n0(e, (e) => !t0(i, e, n), n);
	},
	anyof: (e, t, n = J, r) => {
		if (!Q(e) || !Q(t)) return !1;
		let i = e0(t, n, r);
		return n0(e, (e) => t0(i, e, n), n);
	},
	noneof: (e, t, n = J, r) => {
		if (!Q(e) || !Q(t)) return !1;
		let i = e0(t, n, r);
		return !n0(e, (e) => t0(i, e, n), n);
	},
	sizeof: (e, t) => !Q(e) && !$(e) || !Q(t) && !$(t) ? !1 : (Q(e) ? Z(e) : e.length) === (Q(t) ? Z(t) : t.length),
	size: (e, t) => !Q(e) && !$(e) || !lf(t) ? !1 : (Q(e) ? Z(e) : e.length) === t
}, i0 = (e, t, n, r = J, i) => !$(e) || !$(t) ? !1 : u_(i !== void 0 && r.regexSites?.has(i) === !0 ? "" : t.slice(1, -1), n, e, !1, r, i), a0 = (e) => e.replace(/\\/g, "\\\\").replace(/'/g, "\\'").replace(/\x08/g, "\\b").replace(/\f/g, "\\f").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/\t/g, "\\t").replace(/[\x00-\x07\x0b\x0e-\x1f]/g, (e) => "\\u00" + e.charCodeAt(0).toString(16).padStart(2, "0")), o0 = (e, t) => e.concat(`[${t}]`), s0 = (e, t) => e < 0 ? t + e : e, c0 = (e, t) => {
	let n = Z(e), r = s0(t, n);
	return r >= 0 && r < n ? {
		exists: !0,
		value: X(e, r) ? e[r] : void 0,
		index: r
	} : { exists: !1 };
}, l0 = (e, t) => {
	for (let n of t) e.push(n);
}, u0 = 1e6, d0 = 100, ev = 1e6, tv = 20, nv = 1e4, rv = 1e4, iv = class {
	constructor(e) {
		this.weight = 0, this.nodes = 0, this.stringPositions = 0, this.done = !1, this.seen = /* @__PURE__ */ new Set(), this.frames = [], this.visit(e);
	}
	advance(e) {
		let t = this.nodes + e, { frames: n } = this;
		for (; n.length > 0 && this.nodes < t;) {
			let e = n[n.length - 1];
			if (e.i >= e.length) {
				n.pop();
				continue;
			}
			let t = e.i++;
			if (e.keys === null) {
				let n = e.container;
				if (e.indices !== null) {
					let r = Number(e.indices[t]);
					X(n, r) && this.visit(n[r]);
				} else if (X(n, t)) this.visit(n[t]);
				else if (++e.holes > rv) {
					let r = e.length, i = Object.getOwnPropertyNames(n).filter((e) => {
						let n = Number(e);
						return Number.isInteger(n) && n > t && n < r && String(n) === e;
					});
					e.indices = i, e.length = i.length, e.i = 0;
				}
			} else {
				let n = e.container, r = e.keys[t];
				if (!X(n, r)) continue;
				this.weight += r.length, this.visit(n[r]);
			}
		}
		n.length === 0 && (this.done = !0);
	}
	visit(e) {
		if (this.nodes++, this.weight += typeof e == "string" ? 1 + e.length : 1, typeof e == "string" && (this.stringPositions += 1 + e.length), typeof e == "object" && e && !this.seen.has(e)) {
			if (this.seen.add(e), Q(e)) this.frames.push({
				container: e,
				keys: null,
				indices: null,
				length: Z(e),
				i: 0,
				holes: 0
			});
			else if (cf(e)) {
				let t = Object.keys(e);
				this.frames.push({
					container: e,
					keys: t,
					indices: null,
					length: t.length,
					i: 0,
					holes: 0
				});
			}
		}
	}
}, av = class {
	constructor(e, t = {}) {
		this.steps = 0, this.largestRegexProgram = 0, this.regexSteps = 0, this.rootQueryCache = /* @__PURE__ */ new Map(), this.setCaches = /* @__PURE__ */ new Map(), this.siteSetCache = (e) => {
			let t = this.setCaches.get(e);
			return t === void 0 && (t = /* @__PURE__ */ new WeakMap(), this.setCaches.set(e, t)), t;
		}, this.canonicalNames = /* @__PURE__ */ new Map(), this.canonicalName = (e, t) => {
			let n = this.canonicalNames.get(e);
			return n === void 0 && (this.tick(t.length), n = Object.keys({ [t]: 0 })[0], this.canonicalNames.set(e, n), this.escapedNames.has(n) || this.escapedNames.set(n, a0(n))), n;
		}, this.escapedNames = /* @__PURE__ */ new Map(), this.formatStringLiteralPath = (e, t) => {
			let n = this.escapedNames.get(t);
			return n === void 0 && (this.tick(t.length), n = a0(t), this.escapedNames.set(t, n)), e.concat(`['${n}']`);
		}, this.forEachElement = (e, t) => {
			let n = Z(e);
			for (let r = 0; r < n; r++) this.tick(), X(e, r) && t(e[r], r);
		}, this.retained = 0, this.retain = () => {
			if (!(++this.retained <= this.retainedLimit)) {
				if (this.adaptiveLimit) {
					let e = this.weigher ??= new iv(this.rootPayload.value);
					for (; !e.done;) if (e.advance(Math.max(nv, Math.ceil((this.retained - this.retainedLimit) / tv))), this.raiseLimits(e), this.retained <= this.retainedLimit) return;
					if (this.raiseLimits(e), this.retained <= this.retainedLimit) return;
				}
				throw new q(`Query retains more than ${this.retainedLimit} nodes`);
			}
		}, this.raiseLimits = (e) => {
			let t = Math.min(this.regexSteps, this.largestRegexProgram * e.stringPositions);
			this.stepLimit = Math.max(u0, d0 * e.weight) + t, this.retainedLimit = Math.max(ev, tv * e.nodes);
		}, this.tick = Object.assign((e = 1) => {
			if (this.steps += e, !(this.steps <= this.stepLimit)) {
				if (this.adaptiveLimit) {
					let e = this.weigher ??= new iv(this.rootPayload.value);
					for (; !e.done;) if (e.advance(Math.max(nv, Math.ceil((this.steps - this.stepLimit) / d0))), this.raiseLimits(e), this.steps <= this.stepLimit) return;
					if (this.raiseLimits(e), this.steps <= this.stepLimit) return;
				}
				throw new q(`Query exceeded ${this.stepLimit} evaluation steps`);
			}
		}, {
			regexProgram: (e) => {
				this.largestRegexProgram = Math.max(this.largestRegexProgram, e);
			},
			regexWork: (e) => {
				this.regexSteps += e, this.tick(e);
			},
			regexSites: /* @__PURE__ */ new Map()
		}), this.readsCurrent = /* @__PURE__ */ new WeakMap(), this.invariantResults = /* @__PURE__ */ new Map(), this.isInvariant = (e) => (this.readsCurrent.has(e) || this.classify(e), !this.readsCurrent.get(e)), this.classify = (e) => {
			let t = this.readsCurrent, n = [], r = (e) => {
				if (typeof e != "object" || !e) return !1;
				let r = t.get(e);
				if (r !== void 0) return r;
				let i = e.type;
				if (i === "current") return t.set(e, !0), !0;
				if (i === "filterExpression" || i === "value") return t.set(e, !1), !1;
				let a = Object.values(e);
				n.push({
					node: e,
					children: a,
					i: 0,
					reads: !1
				});
			};
			for (r(e); n.length > 0;) {
				let e = n[n.length - 1];
				e.i < e.children.length ? r(e.children[e.i++]) === !0 && (e.reads = !0) : (t.set(e.node, e.reads), n.pop(), e.reads && n.length > 0 && (n[n.length - 1].reads = !0));
			}
		}, this.memoInvariant = (e, t) => {
			if (!this.isInvariant(e)) return t();
			if (this.invariantResults.has(e)) return this.invariantResults.get(e);
			let n = t();
			return this.invariantResults.set(e, n), n;
		}, this.handleRootQuery = (e, t) => {
			if (this.rootQueryCache.has(e)) return this.rootQueryCache.get(e);
			let n = this.handleSubscript(this.rootPayload, t);
			return this.rootQueryCache.set(e, n), n;
		}, this.handleIdentifier = (e, t) => this.selectMember(e, t), this.handleStringLiteral = (e, t) => this.selectMember(e, t), this.selectMember = ({ value: e, paths: t }, n) => {
			if (!cf(e)) return;
			let r = this.canonicalName(n, n.value);
			if (X(e, r)) return {
				value: e[r],
				paths: this.formatStringLiteralPath(t, r)
			};
		}, this.handleWildcard = ({ value: e, paths: t }) => {
			if (Q(e)) {
				let n = [];
				return this.forEachElement(e, (e, r) => {
					this.retain(), n.push({
						value: e,
						paths: o0(t, r)
					});
				}), n;
			}
			if (cf(e)) {
				let n = af(e);
				this.tick(n.length);
				let r = [];
				for (let i of n) X(e, i) && (this.retain(), r.push({
					value: e[i],
					paths: this.formatStringLiteralPath(t, i)
				}));
				return r;
			}
			return [];
		}, this.handleNumericLiteral = ({ value: e, paths: t }, n) => {
			if (!Q(e)) return;
			let r = c0(e, n.value);
			if (r.exists) return {
				value: r.value,
				paths: o0(t, r.index)
			};
		}, this.handleDotNumericLiteral = ({ value: e, paths: t }, n) => {
			if (Q(e)) {
				let r = c0(e, n.value);
				return r.exists ? {
					value: r.value,
					paths: o0(t, r.index)
				} : void 0;
			}
			if (cf(e)) {
				let r = String(n.value);
				return X(e, r) ? {
					value: e[r],
					paths: this.formatStringLiteralPath(t, r)
				} : void 0;
			}
		}, this.handleSlices = ({ value: e, paths: t }, n) => {
			if (!Q(e)) return [];
			let r = Z(e), i = n.step ?? 1, a, o, s, c;
			if (i === 0) return [];
			i > 0 ? (a = n.start === null ? 0 : s0(n.start, r), o = n.end === null ? r : s0(n.end, r)) : (a = n.start === null ? r - 1 : s0(n.start, r), o = n.end === null ? -r - 1 : s0(n.end, r)), i > 0 ? (s = Math.max(a, 0), c = Math.min(o, r)) : (c = Math.min(a, r - 1), s = Math.max(o, -1));
			let l = [], u = i > 0 ? s : c;
			for (; i > 0 && u < c || i < 0 && u > s;) this.tick(), this.retain(), l.push({
				value: X(e, u) ? e[u] : void 0,
				paths: o0(t, u)
			}), u += i;
			return l;
		}, this.handleUnions = (e, t) => {
			let n = [];
			for (let r of t.values) switch (this.tick(), r.type) {
				case "identifier":
					if (cf(e.value)) {
						let t = this.handleIdentifier(e, r);
						uf(t) && (this.retain(), n.push(t));
					}
					break;
				case "stringLiteral":
					if (cf(e.value)) {
						let t = this.handleStringLiteral(e, r);
						uf(t) && (this.retain(), n.push(t));
					}
					break;
				case "numericLiteral":
					if (Q(e.value)) {
						let t = this.handleNumericLiteral(e, r);
						uf(t) && (this.retain(), n.push(t));
					}
					break;
				case "wildcard":
					l0(n, this.handleWildcard(e));
					break;
				case "slices":
				case "filterExpression": l0(n, this.handleBracketExpressionContent(e, r));
			}
			return n;
		}, this.handleDotdot = (e, t) => {
			let n = [];
			return this.collectDotdot(e, t, n), n;
		}, this.collectDotdot = (e, t, n) => {
			let r = t.value, i = [];
			this.tick();
			let a = e;
			for (; a !== void 0;) {
				let e = a.value;
				switch (r.type) {
					case "bracketMember": {
						let e = this.handleBracketMemberContent(a, r.value);
						uf(e) && (this.retain(), n.push(e));
						break;
					}
					case "bracketExpression":
						l0(n, this.handleBracketExpressionContent(a, r.value));
						break;
					case "wildcard":
						l0(n, this.handleWildcard(a));
						break;
					case "identifier": {
						let e = this.handleIdentifier(a, r);
						uf(e) && (this.retain(), n.push(e));
					}
				}
				if (cf(e)) {
					let t = af(e);
					this.tick(t.length), i.push({
						parent: a,
						keys: t,
						length: t.length,
						i: 0
					});
				} else Q(e) && i.push({
					parent: a,
					keys: null,
					length: Z(e),
					i: 0
				});
				for (a = void 0; i.length > 0;) {
					let e = i[i.length - 1];
					if (e.i >= e.length) {
						i.pop();
						continue;
					}
					let t = e.i++;
					if (e.keys === null) {
						this.tick();
						let n = e.parent.value;
						if (!X(n, t)) continue;
						a = {
							value: n[t],
							paths: o0(e.parent.paths, t)
						};
					} else {
						let n = e.parent.value, r = e.keys[t];
						if (!X(n, r)) continue;
						a = {
							value: n[r],
							paths: this.formatStringLiteralPath(e.parent.paths, r)
						};
					}
					break;
				}
			}
		}, this.handleOperationContent = (e, t) => {
			switch (this.tick(), t.type) {
				case "root": return this.handleRootQuery(t, t.next);
				case "current": return this.handleSubscript(e, t.next);
				case "value": return {
					value: t.value,
					paths: e.paths
				};
				case "groupOperation": return this.memoInvariant(t, () => this.handleOperationContent(e, t.value));
				case "functionCall": return {
					value: this.handleFunctionCall(e, t),
					paths: e.paths
				};
				case "operation": {
					let n = [], r = t;
					for (; r.type === "operation";) n.push({
						operator: r.operator,
						right: r.right
					}), r = r.left;
					let i = this.handleOperationContent(e, r)?.value;
					this.tick(n.length);
					for (let t = n.length - 1; t >= 0; t--) {
						let r = this.handleOperationContent(e, n[t].right)?.value;
						if (!lf(i) || !lf(r)) i = void 0;
						else switch (n[t].operator) {
							case "plus":
								i += r;
								break;
							case "minus":
								i -= r;
								break;
							case "div":
								i = r === 0 ? void 0 : i / r;
								break;
							case "multi": i *= r;
						}
					}
					return lf(i) ? {
						value: i,
						paths: e.paths
					} : void 0;
				}
			}
		}, this.handleComparator = (e, t) => this.memoInvariant(t, () => this.evaluateComparator(e, t)), this.evaluateComparator = (e, t) => {
			let n = this.handleOperationContent(e, t.left)?.value;
			if (t.operator === "empty") return !Q(n) && !$(n) ? !1 : (Q(n) ? Z(n) : n.length) === 0;
			if (t.operator === "reg") return i0(n, t.right.value, t.right.opts, this.tick, t);
			let r = this.handleOperationContent(e, t.right)?.value, i = r0[t.operator];
			if (i) {
				let e = this.isInvariant(t.right) ? this.siteSetCache(t.right) : void 0;
				return i(n, r, this.tick, e);
			}
			return !1;
		}, this.handleLogicalExpression = (e, t) => this.memoInvariant(t, () => this.evaluateLogicalExpression(e, t)), this.evaluateLogicalExpression = (e, t) => {
			let n = [], r = !this.isInvariant(t), i = t;
			for (; i.type === "logicalExpression" && (i === t || !r || !this.isInvariant(i));) n.push({
				operator: i.operator,
				right: i.right
			}), i = i.left;
			this.tick(n.length);
			let a = this.handleFilterExpressionContent(e, i);
			for (let t = n.length - 1; t >= 0; t--) (n[t].operator === "and" ? a : !a) && (a = this.handleFilterExpressionContent(e, n[t].right));
			return a;
		}, this.handleFunctionCall = (e, t) => this.memoInvariant(t, () => this.evaluateFunctionCall(e, t)), this.evaluateFunctionCall = (e, t) => {
			let n = t.name === "count" || t.name === "value", r = t.args.map((t) => {
				let r = this.handleOperationContent(e, t);
				return !n || t.type !== "root" && t.type !== "current" ? r?.value : r?.isIndefinite ? new t_(r.value) : new t_(uf(r?.value) ? [r?.value] : []);
			}), i = d_[t.name], a = t.args[1], o = a?.type === "stringLiteral" || a?.subtype === "string";
			return i ? i(r, this.tick, o ? t : void 0) : void 0;
		}, this.handleFilterExpressionContent = (e, t) => {
			switch (this.tick(), t.type) {
				case "logicalExpression": return this.handleLogicalExpression(e, t);
				case "comparator": return this.handleComparator(e, t);
				case "groupExpression": return this.memoInvariant(t, () => this.handleFilterExpressionContent(e, t.value));
				case "notExpression": return this.memoInvariant(t, () => !this.handleFilterExpressionContent(e, t.value));
				case "functionCall": return !!this.handleFunctionCall(e, t);
				case "root": {
					let e = this.handleRootQuery(t, t.next);
					return e?.isIndefinite ? Array.isArray(e.value) && e.value.length > 0 : uf(e);
				}
				case "current": {
					let n = this.handleSubscript(e, t.next);
					return n?.isIndefinite ? Array.isArray(n.value) && n.value.length > 0 : uf(n);
				}
				case "value": return !!t.value;
			}
		}, this.handleBracketMemberContent = (e, t) => {
			switch (t.type) {
				case "identifier": return this.handleIdentifier(e, t);
				case "numericLiteral": return this.handleNumericLiteral(e, t);
				case "stringLiteral": return this.handleStringLiteral(e, t);
			}
		}, this.handleBracketExpressionContent = (e, t) => {
			let n = e.value;
			switch (t.type) {
				case "filterExpression": {
					let r = [];
					if (Q(n)) this.forEachElement(n, (n, i) => {
						let a = {
							value: n,
							paths: o0(e.paths, i)
						};
						this.handleFilterExpressionContent(a, t.value) && (this.retain(), r.push(a));
					});
					else if (cf(n)) {
						let i = af(n);
						this.tick(i.length);
						for (let a of i) {
							if (!X(n, a)) continue;
							let i = {
								value: n[a],
								paths: this.formatStringLiteralPath(e.paths, a)
							};
							this.handleFilterExpressionContent(i, t.value) && (this.retain(), r.push(i));
						}
					}
					return r;
				}
				case "unions": return this.handleUnions(e, t);
				case "wildcard": return this.handleWildcard(e);
				case "slices": return this.handleSlices(e, t);
			}
		}, this.isIndefiniteSegment = (e) => {
			let t = e.value;
			return t.type === "bracketExpression" || t.type === "dotdot" || t.type === "dot" && t.value.type === "wildcard";
		}, this.selectMany = (e, t) => {
			let n = t.value;
			switch (n.type) {
				case "bracketExpression": return this.handleBracketExpressionContent(e, n.value);
				case "dotdot": return this.handleDotdot(e, n);
				default: return this.handleWildcard(e);
			}
		}, this.selectOne = (e, t) => {
			let n = t.value;
			switch (n.type) {
				case "bracketMember": return this.handleBracketMemberContent(e, n.value);
				case "dot":
					if (n.value.type === "identifier") return this.handleIdentifier(e, n.value);
					if (n.value.type === "numericLiteral") return this.handleDotNumericLiteral(e, n.value);
			}
		}, this.handleSubscript = (e, t) => {
			if (t === null) return e;
			let n = [], r = [{
				node: e,
				segment: t
			}], i = !1;
			for (; r.length > 0;) {
				let { node: e, segment: t } = r.pop(), a;
				if (this.isIndefiniteSegment(t)) i = !0, a = this.selectMany(e, t);
				else {
					this.tick();
					let n = this.selectOne(e, t);
					if (!uf(n)) continue;
					a = [n];
				}
				let o = t.next;
				if (o === null) l0(n, a);
				else for (let e = a.length - 1; e >= 0; e--) r.push({
					node: a[e],
					segment: o
				});
			}
			if (!i) return n[0];
			let a = [], o = [];
			for (let e of n) a.push(e.value), o.push(e.paths);
			return {
				value: a,
				paths: o,
				isIndefinite: !0
			};
		}, this.handleRoot = (e) => {
			try {
				return this.handleSubscript(this.rootPayload, e.next);
			} catch (e) {
				throw of(e) ? new q("Query is nested too deeply") : sf(e) ? new q("Query result is too large") : e;
			}
		}, this.rootPayload = {
			value: e,
			paths: "$"
		}, this.adaptiveLimit = t.maxSteps === void 0, this.stepLimit = t.maxSteps ?? u0, this.retainedLimit = this.adaptiveLimit ? ev : 1e400;
	}
}, ov = (e, t, n) => {
	let r = function(e) {
		let t;
		try {
			t = np(e);
		} catch (e) {
			if (of(e)) throw new K(1, 1, "Expression is nested too deeply");
			if (e instanceof RangeError) throw new K(1, 1, "Expression is too large to parse");
			if (e && typeof e == "object" && "location" in e && "message" in e) {
				let t = e;
				throw new K(t.location.start.line, t.location.start.column, t.message);
			}
			throw e;
		}
		return function(e) {
			let t = [{
				node: e,
				context: "nodes"
			}], n = (e) => {
				for (let n = e.next; n; n = n.next) {
					let e = n.value;
					if (e.type === "dotdot" && (e = e.value), e.type !== "bracketExpression") continue;
					let r = e.value, i = r.type === "unions" ? r.values : [r];
					for (let e of i) e.type === "filterExpression" && t.push({
						node: e.value,
						context: "test"
					});
				}
			};
			for (; t.length > 0;) {
				let { node: e, context: r } = t.pop();
				if (typeof e != "object" || !e) continue;
				let i = e;
				if (op(i)) r === "value" && !sp(i) && ap("A non-singular query cannot be compared or used as a value: use a name or an index in each segment"), n(i);
				else switch (r === "nodes" && ap(`Expected a query, found ${String(i.type)}`), i.type) {
					case "logicalExpression":
					case "notExpression":
					case "groupExpression":
						i.type === "logicalExpression" ? t.push({
							node: i.left,
							context: "test"
						}, {
							node: i.right,
							context: "test"
						}) : t.push({
							node: i.value,
							context: "test"
						});
						break;
					case "comparator": {
						let e = rp.has(i.operator) ? "value" : "any";
						t.push({
							node: i.left,
							context: e
						}), i.operator !== "reg" && t.push({
							node: i.right,
							context: e
						});
						break;
					}
					case "functionCall": {
						let e = i.name, n = ip[e], a = i.args;
						a.length !== n.args.length && ap(`${e}() takes ${n.args.length} argument${n.args.length > 1 ? "s" : ""}, found ${a.length}`), r === "test" && !n.logical && ap(`The result of ${e}() must be compared`), r === "value" && n.logical && ap(`The result of ${e}() cannot be compared`), a.forEach((e, r) => t.push({
							node: e,
							context: n.args[r]
						}));
						break;
					}
					case "operation":
						t.push({
							node: i.left,
							context: "value"
						}, {
							node: i.right,
							context: "value"
						});
						break;
					case "groupOperation":
						t.push({
							node: i.value,
							context: r === "any" ? "any" : "value"
						});
						break;
					case "value": r === "test" && ap("A literal must be compared");
				}
			}
		}(t), t;
	}(t), i = new av(e, n).handleRoot(r);
	return !i?.isIndefinite && n.returnArray ? i === void 0 ? [] : [i.value] : i?.value;
}, sv = (e, t, n) => {
	let r = [];
	for (let i of t) {
		let t = ov(e, i, n);
		uf(t) && r.push(t);
	}
	return r;
}, cv = (e, t, n = {}) => {
	try {
		return Q(t) ? sv(e, t, n) : ov(e, t, n);
	} catch (e) {
		if (!n.hideExceptions) throw e;
		return n.returnArray ? [] : void 0;
	}
}, 
// node_modules/json-renderers-run-instructions-steps-multi/src/v2/runStep/applyStaticInstruction.js
lv = {
	unshift: (e, t) => e?.unshift(structuredClone(t)),
	push: (e, t) => e?.push(structuredClone(t)),
	unshiftSerialToRows: (e, t) => {
		e?.forEach((e, n) => {
			let r = structuredClone(t);
			r.textContent = n + 1, e?.children?.unshift(r);
		});
	},
	pushToRows: (e, t) => {
		e?.forEach((e) => {
			e?.children?.push(structuredClone(t));
		});
	}
}, uv = (e, t, n = !1) => {
	let r = g[e.templateKey];
	if (r === void 0) throw Error(`Instruction spec not found: ${e.templateKey}`);
	let i = cv(t, e.destinationPath?.jsonPath, { returnArray: !0 });
	return (0, lv[e.destinationPath?.action])?.(i[0], r), n && console.log("template : ", i, r), n && console.log("state : ", t), t;
}, dv = (e, t) => {
	if (!((e) => typeof e == "object" && !!e && !Array.isArray(e))(e)) return;
	let n = {};
	for (let [r, i] of Object.entries(e)) n[r] = ay(t, i);
	return n;
}, 
// node_modules/json-transformer-funcs-primitive/src/v12/forChildren/index.js
ey = (e, t) => {
	let n = structuredClone(e);
	if (Array.isArray(n)) return n.map((e) => ay(t, e));
}, 
// node_modules/json-transformer-funcs-primitive/src/v12/commonReplace.js
ty = (e, t, n) => {
	n && console.log("inStringTemplate, inElement : ", e, t);
	let r = typeof t == "object" && !!t && "rowData" in t;
	if (e === "${agg:count}" && r) return Array.isArray(t.rowData) ? t.rowData.length : void 0;
	if (e === "${rowValue}") {
		if (r) return t.rowData;
		if (typeof t == "string") return t;
	}
	return e.replace(/\$\{(\w+)\}/g, (e, n) => t[n] === void 0 ? e : t[n]);
}, 
// node_modules/json-transformer-funcs-primitive/src/v12/guard/index.js
ny = (e, t, n) => {
	if (n && console.log("inElement : ", e), n && console.log("inTemplate : ", t, typeof e), t == null) throw TypeError("inTemplate is required");
	if (typeof t != "object" && typeof t != "string") throw TypeError("inTemplate must be an object or string");
	if (e === null || typeof e != "object" && typeof e != "string" || Array.isArray(e)) throw TypeError("inElement must be an object or string");
	return !0;
}, 
// node_modules/json-transformer-funcs-primitive/src/v12/registerGlobal/meta.js
ry = {
	name: "json-transformer-funcs-primitive",
	version: "1.11.1"
}, 
// node_modules/json-transformer-funcs-primitive/src/v12/registerGlobal/index.js
iy = (e) => {
	typeof globalThis < "u" && e && (globalThis.ks ??= {}, globalThis.ks.transformer ??= {}, globalThis.ks.transformer.funcs ??= {}, globalThis.ks.transformer.funcs.primitive = {
		meta: ry,
		applyTemplate: e
	});
}, 
// node_modules/json-transformer-funcs-primitive/src/v12/index.js
ay = (e, t, n) => {
	n && console.log("localElement, localTemplate : ", e, t), ny(e, t, n);
	let r = structuredClone(t);
	return typeof r == "string" ? ty(r, e) : (typeof r != "object" || !r || ("textContent" in r && (r.textContent = ((e, t, n) => ty(e, t, n))(r?.textContent, e, n)), "attributes" in r && (r.attributes = dv(r?.attributes, e)), "children" in r && (r.children = ey(r?.children, e))), r);
};
iy(ay);
// node_modules/json-transformer-funcs-one-dimension/src/v11/guard/index.js
var oy = (e, t, n) => {
	if (n && (console.log("inSource : ", e), console.log("inTemplate : ", t)), !Array.isArray(e)) throw TypeError("inSource must be an Array");
	if (e.length === 0) throw Error("inSource cannot be empty");
	if (!t || typeof t != "object" && typeof t != "string" && Array.isArray(inElement)) throw TypeError("inTemplate must be an object or string");
	return !0;
}, 
// node_modules/json-transformer-funcs-one-dimension/src/v11/register/meta.js
sy = {
	name: "json-transformer-funcs-one-dimension",
	version: "1.10.1"
}, 
// node_modules/json-transformer-funcs-one-dimension/src/v11/register/index.js
cy = (e, t) => {
	if (typeof globalThis < "u") return globalThis.ks ??= {}, globalThis.ks.transformer ??= {}, globalThis.ks.transformer.funcs ??= {}, globalThis.ks.transformer.funcs.oneDimension = {
		meta: sy,
		individualTemplate: e,
		template: t
	}, globalThis.ks.transformer.funcs.oneDimension;
}, 
// node_modules/json-transformer-funcs-one-dimension/src/v11/index.js
ly = (e, t, n) => {
	let r = t;
	return oy(e, r, n), e.map((e) => ay(e, r, n));
}, uy = (e, t) => (oy(e, t), e.map((e) => ay(e, e[t])));
cy(uy, ly);
// node_modules/json-transformer-funcs-two-dimensions/src/v10/index.js
var dy = ({ outer: e = [], outerSpec: t, getInner: n, innerSpec: r } = {}) => e.map((e) => {
	let i = ay(e, t), a = n ? n(e) : [];
	return i.children = a.length > 0 ? ly(a, r) : [], i;
}), e2 = ({ columns: e = [], data: t = [], columnSpec: n, rowSpec: r } = {}) => dy({
	outer: Array.isArray(t) ? t : t?.data ?? t?.rows ?? [],
	outerSpec: r,
	innerSpec: n,
	getInner: (t) => e.map((e) => ({
		...e,
		rowValue: t[e.columnName]
	}))
}), t2 = ({ columns: e = [], data: t = [], rows: n, columnSpec: r, rowSpec: i } = {}) => {
	let a = n ?? (Array.isArray(t) ? t : t?.data ?? t?.rows ?? []);
	return dy({
		outer: e,
		outerSpec: r,
		innerSpec: i,
		getInner: (e) => Array.isArray(e.options) && e.options.length > 0 ? e.options.map((e) => typeof e == "object" ? e : { rowValue: e }) : a.map((t) => ({
			...t,
			rowValue: t[e.columnName] ?? t.value ?? t
		}))
	});
}, 
// node_modules/json-renderers-run-instructions-steps-multi/src/v2/runStep/buildResult.js
n2 = {
	applyTemplate: (e, t) => ay(t, g[e.templateKey]),
	fromCollection: (e, t) => ly(t, g[e.templateKey]),
	rowOnColumn: (e, t) => e2({
		columns: t.columns,
		data: t.rows,
		columnSpec: g[e.templateKey?.columnKey],
		rowSpec: g[e.templateKey?.rowKey]
	}),
	columnOnRow: (e, t) => t2({
		columns: t.columns,
		data: t.rows,
		columnSpec: g[e.templateKey?.columnKey],
		rowSpec: g[e.templateKey?.rowKey]
	}),
	loopWithIndividualTemplate: (e, t) => uy(t, g[e.templateKey])
}, r2 = (e, t) => {
	let n = n2[e.func];
	if (!n) throw Error(`Unsupported instruction func: ${e.func}`);
	return n(e, t);
}, 
// node_modules/json-renderers-run-instructions-steps-multi/src/v2/runStep/readSource.js
i2 = {
	applyTemplate: (e, t) => cv(t, e.sourcePath),
	fromCollection: (e, t) => cv(t, e.sourcePath),
	rowOnColumn: (e, t) => ({
		columns: cv(t, e.sourcePath?.columns),
		rows: cv(t, e.sourcePath?.rows)
	}),
	columnOnRow: (e, t) => ({
		columns: cv(t, e.sourcePath?.columns),
		rows: cv(t, e.sourcePath?.rows)
	})
}, a2 = (e, t) => {
	let n = i2[e.func];
	if (!n) throw Error(`Unsupported instruction func: ${e.func}`);
	return n(e, t);
}, 
// node_modules/json-renderers-run-instructions-steps-multi/src/v2/runStep/writeResult.js
o2 = (e, t, n) => {
	let r = cv(t, e.destinationPath?.jsonPath, { returnArray: !0 });
	e.func === "applyTemplate" ? r[0]?.push(n) : r[0]?.push(...n);
}, 
// node_modules/json-renderers-run-instructions-steps-multi/src/v2/runStep/index.js
s2 = (e, t, n = !1) => e.skipIf && cv(t.base, e.skipIf, { returnArray: !0 }).length > 0 ? t : e.func === null ? uv(e, t, n) : (o2(e, t, r2(e, a2(e, t))), n && console.log("state : ", t), t), 
// node_modules/json-renderers-run-instructions-steps-multi/src/v2/runStepsInOrder.js
c2 = (e, t, n = !1) => {
	for (let r of e) s2(r, t, n);
	return t;
}, 
// ../json-renderers-run-instructions-steps/src/v20/executeStep.js
l2 = {
	single: ou,
	multi: (e, t, n = !1) => c2(id(e, ((e) => ad[e])(e)), t, n)
}, u2 = (e, t, n = !1) => {
	if (!e || typeof e != "object") throw Error(`Invalid instruction descriptor: expected { type, key }, got ${String(e)}`);
	let { type: r, key: i } = e, a = l2[r];
	if (!a) throw Error(`Unsupported instruction type "${r}" for key "${i}". Expected "single" or "multi".`);
	return a(i, t, n);
}, 
// ../json-renderers-run-instructions-steps/src/v20/registerGlobal/meta.js
d2 = {
	name: "json-renderers-run-instructions-steps",
	version: "1.20.1"
}, 
// ../json-renderers-run-instructions-steps/src/v20/registerGlobal/index.js
e4 = (e) => {
	typeof globalThis < "u" && e && (globalThis.ks ??= {}, globalThis.ks.jsonRenderers ??= {}, globalThis.ks.jsonRenderers.runInstructions ??= {}, globalThis.ks.jsonRenderers.runInstructions.steps = {
		meta: d2,
		runInstructions: e
	});
}, 
// ../json-renderers-run-instructions-steps/src/v20/index.js
t4 = ({ instructions: e = [], base: t, data: n, showLog: r = !1 } = {}) => (e.forEach((e) => {
	u2(e, {
		base: t,
		data: n
	}, r);
}), t);
e4(t4);
// node_modules/declarative-instructions-single/src/v8/index.js
var n4 = {
	"options-search": {
		narration: "Insert the search toolbar frame before the table when a search feature is enabled.",
		destinationPath: {
			fileName: "base",
			filePath: ["children"],
			action: "unshift",
			jsonPath: "$.base.children"
		},
		sourcePath: null,
		templateKey: "searchToolbar",
		func: null,
		skipIf: "$..*[?@.attributes['data-role'] == 'search-toolbar']"
	},
	"options-search-showLabel": {
		narration: "Insert the search label into its configured slot.",
		destinationPath: {
			fileName: "base",
			filePath: ["children"],
			action: "push",
			jsonPath: "$.base..*[?@.attributes['data-role'] == 'search-label-slot'].children"
		},
		sourcePath: null,
		templateKey: "searchLabel",
		func: null,
		skipIf: "$..*[?@.attributes.id == 'table-title']"
	},
	"options-search-showHelper": {
		narration: "Insert the search helper text into its configured slot.",
		destinationPath: {
			action: "push",
			jsonPath: "$.base..*[?@.attributes['data-role'] == 'search-helper-slot'].children"
		},
		sourcePath: null,
		templateKey: "searchHelper",
		func: null,
		skipIf: "$..*[?@.attributes.id == 'search-feedback']"
	},
	"options-search-showInput": {
		narration: "Insert the search input into its configured slot.",
		destinationPath: {
			action: "push",
			jsonPath: "$.base..*[?@.attributes['data-role'] == 'search-input-slot'].children"
		},
		sourcePath: null,
		templateKey: "searchInput",
		func: null,
		skipIf: "$..*[?@.attributes.id == 'tableSearch']"
	},
	buildHeaderClickable: {
		type: "single",
		narration: "Build table header",
		destinationPath: { jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-header-row'].children" },
		sourcePath: "$.data.columns",
		templateKey: "tableHeaderClickable",
		func: "fromCollection"
	},
	buildColgroup: {
		narration: "Build column widths",
		destinationPath: { jsonPath: "$..*[?@.attributes['data-role'] == 'table-colgroup'].children" },
		sourcePath: "$.data.columns",
		templateKey: "buildColGroup",
		func: "fromCollection"
	},
	buildHeader: {
		type: "single",
		narration: "Build table header",
		destinationPath: { jsonPath: "$..*[?@.attributes['data-role'] == 'table-header-row'].children" },
		sourcePath: "$.data.columns",
		templateKey: "buildHeader",
		func: "fromCollection"
	},
	buildFooter: {
		type: "single",
		narration: "Build table footer",
		destinationPath: { jsonPath: "$..*[?@.attributes['data-role'] == 'table-footer-row'].children" },
		sourcePath: "$.data.columns",
		templateKey: "buildFooter",
		func: "fromCollection"
	},
	buildBody: {
		type: "rowOnColumn",
		narration: "Build table body",
		sourcePath: {
			rows: "$.data.data",
			columns: "$.data.columns"
		},
		destinationPath: { jsonPath: "$..*[?@.attributes['data-role'] == 'table-body'].children" },
		templateKey: {
			rowKey: "buildBodyTr",
			columnKey: "buildBodyCell"
		},
		func: "rowOnColumn"
	},
	buildFormField: {
		type: "single",
		narration: "Build form fields from columns",
		destinationPath: { jsonPath: "$.base..*[?@.attributes['data-role'] == 'form-body'].children" },
		sourcePath: "$.data.columns",
		templateKey: "buildFormField",
		func: "fromCollection"
	},
	buildSelectWithOptions: {
		type: "columnOnRow",
		narration: "Build selects with options",
		sourcePath: {
			columns: "$.data.columns",
			rows: "$.data.data"
		},
		destinationPath: { jsonPath: "$.base.children" },
		templateKey: {
			columnKey: "buildSelect",
			rowKey: "buildOption"
		},
		func: "columnOnRow"
	},
	buildSelectOptions: {
		type: "single",
		narration: "Build select options",
		destinationPath: { jsonPath: "$.base.children" },
		sourcePath: "$.data.data",
		templateKey: "buildOption",
		func: "fromCollection"
	},
	buildOptionsArray: {
		type: "single",
		narration: "Build options array",
		destinationPath: { jsonPath: "$.base" },
		sourcePath: "$.data.data",
		templateKey: "buildOption",
		func: "fromCollection"
	},
	buildDataListWithOptions: {
		type: "columnOnRow",
		narration: "Build datalists with options",
		sourcePath: {
			columns: "$.data.columns",
			rows: "$.data.data"
		},
		destinationPath: { jsonPath: "$.base.children" },
		templateKey: {
			columnKey: "buildDataList",
			rowKey: "buildOption"
		},
		func: "columnOnRow"
	},
	buildAccordionItems: {
		type: "single",
		narration: "Build accordion items from array",
		destinationPath: { jsonPath: "$.base.children" },
		sourcePath: "$.data.items",
		templateKey: "buildAccordionItem",
		func: "fromCollection"
	},
	buildCardBody: {
		type: "single",
		narration: "Build card body content",
		destinationPath: {
			action: "push",
			jsonPath: "$.base..*[?@.attributes['data-role'] == 'card-body'].children"
		},
		sourcePath: "$.data",
		templateKey: "buildCardBodyTemplate",
		func: "applyTemplate"
	},
	buildCardHeader: {
		type: "single",
		narration: "Build card header content",
		destinationPath: {
			action: "push",
			jsonPath: "$.base..*[?@.attributes['data-role'] == 'card-header'].children"
		},
		sourcePath: "$.data",
		templateKey: "buildCardHeaderTemplate",
		func: "applyTemplate"
	},
	buildCardFooter: {
		type: "single",
		narration: "Build card footer content",
		destinationPath: {
			action: "push",
			jsonPath: "$.base..*[?@.attributes['data-role'] == 'card-footer'].children"
		},
		sourcePath: "$.data",
		templateKey: "buildCardFooterTemplate",
		func: "applyTemplate"
	},
	buildListItems: {
		type: "single",
		narration: "Build simple list items",
		destinationPath: { jsonPath: "$.base.children" },
		sourcePath: "$.data.items",
		templateKey: "buildListItemTemplate",
		func: "fromCollection"
	},
	buildListGroupItems: {
		type: "single",
		narration: "Build list-group items",
		destinationPath: { jsonPath: "$.base.children" },
		sourcePath: "$.data.items",
		templateKey: "buildListGroupItemTemplate",
		func: "fromCollection"
	},
	buildMenuItems: {
		type: "single",
		narration: "Build navigation menu items",
		destinationPath: { jsonPath: "$.base.children" },
		sourcePath: "$.data.items",
		templateKey: "buildMenuItemTemplate",
		func: "fromCollection"
	},
	buildMenuCards: {
		type: "single",
		narration: "Build menu cards grid",
		destinationPath: { jsonPath: "$.base.children" },
		sourcePath: "$.data.items",
		templateKey: "buildMenuCardItemTemplate",
		func: "fromCollection"
	},
	buildHeaderNavItems: {
		type: "single",
		narration: "Build header navigation list items",
		destinationPath: { jsonPath: "$.base..*[?@.attributes['data-role'] == 'header-nav-list'].children" },
		sourcePath: "$.data.items",
		templateKey: "buildHeaderNavItemTemplate",
		func: "fromCollection"
	},
	buildHeaderNavItemsResponsive: {
		type: "single",
		narration: "Build header navigation list items",
		destinationPath: { jsonPath: "$.base..*[?@.attributes['data-role'] == 'header-nav-list'].children" },
		sourcePath: "$.data.items",
		templateKey: "buildHeaderNavItemTemplateResponsive",
		func: "fromCollection"
	},
	insertMenuById: {
		narration: "Insert the existing headerBase menu into #menu-slot.",
		destinationPath: {
			fileName: "base",
			filePath: ["children"],
			action: "push",
			jsonPath: "$.base..*[?@.attributes.id == 'menu-slot'].children"
		},
		sourcePath: null,
		templateKey: "headerBase",
		func: null,
		skipIf: "$..*[?@.attributes['data-role'] == 'header-nav-list']"
	}
}, 
// node_modules/declarative-instructions-multi/src/v4/index.js
r4 = {
	"options-serial": [
		{
			narration: "Prepend the serial column width to the table colgroup.",
			destinationPath: {
				action: "unshift",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-colgroup'].children"
			},
			sourcePath: null,
			templateKey: "colGroupForSerial",
			func: null
		},
		{
			narration: "Prepend the serial header cell to the table header row.",
			destinationPath: {
				action: "unshift",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-header-row'].children"
			},
			sourcePath: null,
			templateKey: "headerSerialCell",
			func: null
		},
		{
			narration: "Prepend the serial number cell into each table body row.",
			destinationPath: {
				action: "unshiftSerialToRows",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-body'].children"
			},
			sourcePath: null,
			templateKey: "buildBodyCell",
			func: null
		},
		{
			narration: "Prepend the serial footer cell to the table footer row.",
			destinationPath: {
				action: "unshift",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-footer-row'].children"
			},
			sourcePath: null,
			templateKey: "headerSerialCell",
			func: null
		}
	],
	"options-options-showButton": [
		{
			narration: "Append the options column width to the table colgroup.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-colgroup'].children"
			},
			sourcePath: null,
			templateKey: "colGroupForOption",
			func: null
		},
		{
			narration: "Append the options header cell to the table header row.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-header-row'].children"
			},
			sourcePath: null,
			templateKey: "headerForOption",
			func: null
		},
		{
			narration: "Append the options button cell into each table body row.",
			destinationPath: {
				action: "pushToRows",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-body'].children"
			},
			sourcePath: null,
			templateKey: "optionsButtonCell",
			func: null
		},
		{
			narration: "Append the options footer cell to the table footer row.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-footer-row'].children"
			},
			sourcePath: null,
			templateKey: "tdWithButtonSaveWarning",
			func: null
		}
	],
	"options-options-showEditButton": [
		{
			narration: "Append edit column width.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-colgroup'].children"
			},
			sourcePath: null,
			templateKey: "colGroupForEditOption",
			func: null
		},
		{
			narration: "Append edit header.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-header-row'].children"
			},
			sourcePath: null,
			templateKey: "headerForEditOption",
			func: null
		},
		{
			narration: "Append edit button cells to table rows.",
			destinationPath: {
				action: "pushToRows",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-body'].children"
			},
			sourcePath: null,
			templateKey: "optionsEditButtonCell",
			func: null
		},
		{
			narration: "Append an empty footer cell for the edit action column.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-footer-row'].children"
			},
			sourcePath: null,
			templateKey: "emptyCell",
			func: null
		}
	],
	"options-options-showDeleteButton": [
		{
			narration: "Append delete column width.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-colgroup'].children"
			},
			sourcePath: null,
			templateKey: "colGroupForDeleteOption",
			func: null
		},
		{
			narration: "Append delete header.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-header-row'].children"
			},
			sourcePath: null,
			templateKey: "headerForDeleteOption",
			func: null
		},
		{
			narration: "Append delete button cells to table rows.",
			destinationPath: {
				action: "pushToRows",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-body'].children"
			},
			sourcePath: null,
			templateKey: "optionsDeleteButtonCell",
			func: null
		},
		{
			narration: "Append an empty footer cell for the delete action column.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'table-footer-row'].children"
			},
			sourcePath: null,
			templateKey: "emptyCell",
			func: null
		}
	],
	"card-with-footer": [
		{
			narration: "Build card header content.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'card-header'].children"
			},
			sourcePath: "$.data",
			templateKey: "buildCardHeaderTemplate",
			func: "applyTemplate"
		},
		{
			narration: "Build card body content.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'card-body'].children"
			},
			sourcePath: "$.data",
			templateKey: "buildCardBodyTemplate",
			func: "applyTemplate"
		},
		{
			narration: "Build card footer content.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'card-footer'].children"
			},
			sourcePath: "$.data",
			templateKey: "buildCardFooterTemplate",
			func: "applyTemplate"
		}
	],
	"table-search-toolbar": [
		{
			narration: "Insert the search toolbar frame before the table.",
			destinationPath: {
				action: "unshift",
				jsonPath: "$.base.children"
			},
			sourcePath: null,
			templateKey: "searchToolbar",
			func: null,
			skipIf: "$..*[?@.attributes['data-role'] == 'search-toolbar']"
		},
		{
			narration: "Insert the search label into its configured slot.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'search-label-slot'].children"
			},
			sourcePath: null,
			templateKey: "searchLabel",
			func: null,
			skipIf: "$..*[?@.attributes.id == 'table-title']"
		},
		{
			narration: "Insert the search helper text into its configured slot.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'search-helper-slot'].children"
			},
			sourcePath: null,
			templateKey: "searchHelper",
			func: null,
			skipIf: "$..*[?@.attributes.id == 'search-feedback']"
		},
		{
			narration: "Insert the search input into its configured slot.",
			destinationPath: {
				action: "push",
				jsonPath: "$.base..*[?@.attributes['data-role'] == 'search-input-slot'].children"
			},
			sourcePath: null,
			templateKey: "searchInput",
			func: null,
			skipIf: "$..*[?@.attributes.id == 'tableSearch']"
		}
	]
}, 
// src/v25/runOptions/index.js
i4 = (e) => typeof e == "object" && !!e && !Array.isArray(e), a4 = Array.from(/* @__PURE__ */ new Set([...Object.keys(n4), ...Object.keys(r4)])), o4 = (e) => n4[e] === void 0 ? r4[e] === void 0 ? null : {
	type: "multi",
	key: e
} : {
	type: "single",
	key: e
}, s4 = ({ node: e, prefix: t, sequence: n, seen: r }) => {
	let i = (e) => {
		if (!e) return;
		let t = `${e.type}:${e.key}`;
		r.has(t) || (r.add(t), n.push(e));
	};
	for (let [a, o] of Object.entries(e)) {
		if (o === !1 || o == null) continue;
		let e = `${t}-${a}`;
		if (i(o4(e)), i4(o)) s4({
			node: o,
			prefix: e,
			sequence: n,
			seen: r
		});
		else if (o === !0) {
			let t = `${e}-`;
			for (let e of a4) e.startsWith(t) && i(o4(e));
		}
	}
}, c4 = ({ options: e = {} } = {}) => {
	if (!i4(e)) return [];
	let t = [];
	return s4({
		node: e,
		prefix: "options",
		sequence: t,
		seen: /* @__PURE__ */ new Set()
	}), t;
}, 
// src/v25/registerGlobal/meta.js
l4 = {
	name: "json-renderers-run-instructions",
	version: "1.25.1"
}, 
// src/v25/registerGlobal/index.js
u4 = (e) => {
	typeof globalThis < "u" && e && (globalThis.ks ??= {}, globalThis.ks.jsonRenderers ??= {}, globalThis.ks.jsonRenderers.runInstructions ??= {}, globalThis.ks.jsonRenderers.runInstructions.render = {
		meta: l4,
		renderFunc: e
	});
}, 
// src/v25/index.js
d4 = (e) => {
	if (!e.baseFromSpec) return [];
	let t = s[e.baseFromSpec];
	if (t === void 0) throw Error(`Base spec not found: ${e.baseFromSpec}`);
	return structuredClone(t);
}, e3 = ({ instructionMainKey: e, instructionSubKey: t, data: n, options: r, showLog: i = !1 } = {}) => {
	let a = o[e]?.[t];
	if (!a) throw Error(`Definition not found: ${e}.${t}`);
	i && console.log("[v25] json-renderers-run-instructions : ", e, t);
	let s = d4(a), c = a["instructions-type"] ?? [], l = r ? c4({ options: r }) : [], u = [...c, ...l];
	return i && console.log("[v25] instructions : ", u), t4({
		instructions: u,
		base: s,
		data: n,
		showLog: i
	});
};
u4(e3);
export { e3 as default };
