using System.ComponentModel.DataAnnotations;

namespace CounterQuote.Api.Models;

public class Job
{
    public int Id { get; set; }

    [Required]
    public string CustomerName { get; set; } = "";

    public string Material { get; set; } = "";

    public DateTime CreatedDate { get; set; }

    // Countertop configuration
    public string? ConfigurationJson { get; set; }

    // Itemized quotation snapshot
    public string? QuoteJson { get; set; }

    // Final estimated amount
    public decimal? EstimatedTotal { get; set; }

    // Currency used for the quotation
    public string Currency { get; set; } = "USD";

    // Last saved timestamp
    public DateTime? UpdatedDate { get; set; }
}